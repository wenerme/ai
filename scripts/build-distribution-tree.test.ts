import { afterEach, expect, test } from 'bun:test';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./build-distribution-tree.ts', import.meta.url));
const tempDirs: string[] = [];
const kept = [
  '.github/workflows/schedule-update-skills.yaml',
  'LICENSE',
  'README.md',
  'skills/.gitattributes',
  'skills/demo/SKILL.md',
];

afterEach(() => {
  for (const dir of tempDirs.splice(0)) rmSync(dir, { force: true, recursive: true });
});

function fixture(format = 'sha1') {
  const dir = mkdtempSync(join(tmpdir(), 'distribution-fixture-'));
  tempDirs.push(dir);
  const env = {
    PATH: process.env.PATH,
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_AUTHOR_NAME: 'Fixture',
    GIT_AUTHOR_EMAIL: 'fixture@example.test',
    GIT_COMMITTER_NAME: 'Fixture',
    GIT_COMMITTER_EMAIL: 'fixture@example.test',
  };
  function git(args: string[], input?: string | Buffer): string {
    const result = spawnSync('git', args, { cwd: dir, env, input, encoding: 'utf8' });
    if (result.error || result.status !== 0) throw new Error(result.error?.message || result.stderr);
    return result.stdout;
  }
  git(['init', '--quiet', `--object-format=${format}`]);
  return { dir, env, git };
}

type Fixture = ReturnType<typeof fixture>;

function indexBlob(repo: Fixture, path: string, mode = '100644', data = path): void {
  const oid = repo.git(['hash-object', '-w', '--stdin'], data).trim();
  repo.git(['update-index', '-z', '--index-info'], `${mode} blob ${oid}\t${path}\0`);
}

function commit(repo: Fixture, tree = repo.git(['write-tree']).trim()): string {
  return repo.git(['commit-tree', tree, '-m', 'fixture']).trim();
}

function project(repo: Fixture, source: string, extraEnv: Record<string, string> = {}) {
  return spawnSync(process.execPath, [script, source], {
    cwd: repo.dir,
    env: { ...repo.env, ...extraEnv },
    encoding: 'utf8',
  });
}

test('projects only committed distribution entries in a different checkout', () => {
  const source = fixture();
  const oddPath = 'skills/demo/nested/脚本\tline\nnext';
  const excluded = [
    '.agents/scratch.md', '.gitignore', '.github/workflows/update-skills.yaml',
    'scripts/build.ts', 'skills/.google-ai-docs-manifest.json', 'skills/README.md',
    'skills/metadata.json', 'skills/skills.json', 'skills/SKILL.md',
  ];
  for (const path of [...kept, ...excluded]) indexBlob(source, path);
  indexBlob(source, oddPath, '100755', 'original executable bytes\0\n');
  const sha = commit(source);

  const publish = fixture();
  indexBlob(publish, 'README.md', '100644', 'different staged README');
  mkdirSync(join(publish.dir, 'skills/demo'), { recursive: true });
  writeFileSync(join(publish.dir, '.gitignore'), 'ignored.md\n');
  writeFileSync(join(publish.dir, 'skills/demo/ignored.md'), 'runner file');
  writeFileSync(join(publish.dir, 'README.md'), 'different working README');
  publish.git(['fetch', '--no-tags', source.dir, sha]);
  const index = join(publish.dir, '.git/index');
  const activeIndex = readFileSync(index);

  const result = project(publish, sha, { GIT_INDEX_FILE: index });
  expect(result.stderr).toBe('');
  expect(result.status).toBe(0);
  expect(result.stdout).toMatch(/^[a-f\d]{40}\n$/);
  const projected = result.stdout.trim();
  const list = ['ls-tree', '-r', '-z', '--full-tree'];
  expect(publish.git([...list, projected])).toBe(
    source.git([...list, sha, '--', ...kept, oddPath]),
  );
  expect(project(publish, sha).stdout).toBe(result.stdout);
  expect(readFileSync(index)).toEqual(activeIndex);
  expect(readFileSync(join(publish.dir, 'README.md'), 'utf8')).toBe('different working README');
  expect(readFileSync(join(publish.dir, 'skills/demo/ignored.md'), 'utf8')).toBe('runner file');
});

test('requires a literal full commit SHA and disables Git replacements', () => {
  const repo = fixture();
  for (const path of kept) indexBlob(repo, path);
  const tree = repo.git(['write-tree']).trim();
  const sha = commit(repo, tree);
  repo.git(['update-ref', 'refs/heads/source', sha]);
  for (const invalid of ['HEAD', 'source', sha.slice(0, 12), `${sha}^{commit}`, `${sha}\n`, tree, '0'.repeat(40)]) {
    const result = project(repo, invalid);
    expect(result.status).toBe(1);
    expect(result.stdout).toBe('');
  }
  indexBlob(repo, 'README.md', '100644', 'replacement');
  repo.git(['replace', sha, commit(repo)]);
  expect(project(repo, sha).stdout).toBe(`${tree}\n`);
});

test('supports the checkout object format', () => {
  const repo = fixture('sha256');
  for (const path of kept) indexBlob(repo, path);
  const tree = repo.git(['write-tree']).trim();
  const result = project(repo, commit(repo, tree));
  expect(tree).toHaveLength(64);
  expect(result.stdout).toBe(`${tree}\n`);
  expect(result.status).toBe(0);
});

test.each(kept)('fails closed when %s is missing', missing => {
  const repo = fixture();
  for (const path of kept) if (path !== missing) indexBlob(repo, path);
  // Neither a root-level nor a deeper SKILL.md is a skill definition.
  indexBlob(repo, 'skills/SKILL.md');
  indexBlob(repo, 'skills/demo/nested/SKILL.md');
  const result = project(repo, commit(repo));
  expect(result.status).toBe(1);
  expect(result.stdout).toBe('');
  expect(result.stderr).toContain(missing === 'skills/demo/SKILL.md' ? 'skills/<directory>/SKILL.md' : missing);
});

test.each([
  ['symlink', '120000', 'skills/demo/link'],
  ['gitlink', '160000', 'external/submodule'],
])('rejects a %s anywhere in the source tree', (_, mode, path) => {
  const repo = fixture();
  for (const file of kept) indexBlob(repo, file);
  if (mode === '120000') {
    indexBlob(repo, path, mode, '../../README.md');
  } else {
    repo.git(['update-index', '-z', '--index-info'], `${mode} commit ${commit(repo)}\t${path}\0`);
  }
  const result = project(repo, commit(repo));
  expect(result.status).toBe(1);
  expect(result.stdout).toBe('');
  expect(result.stderr).toContain('Unsafe source tree entry');
});

test('rejects an invalid path in a raw Git tree', () => {
  const repo = fixture();
  const blob = repo.git(['hash-object', '-w', '--stdin'], 'fixture').trim();
  const entry = Buffer.concat([Buffer.from('100644 .GiT\0'), Buffer.from(blob, 'hex')]);
  const tree = repo.git(['hash-object', '-w', '--literally', '-t', 'tree', '--stdin'], entry).trim();
  const result = project(repo, commit(repo, tree));
  expect(result.status).toBe(1);
  expect(result.stdout).toBe('');
  expect(result.stderr).toContain('Invalid source tree path');
});

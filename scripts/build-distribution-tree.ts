import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const requiredPaths = new Set([
  'README.md',
  'LICENSE',
  '.github/workflows/schedule-update-skills.yaml',
  'skills/.gitattributes',
]);

function buildDistributionTree(source: string): string {
  const temp = mkdtempSync(join(tmpdir(), 'distribution-index-'));
  try {
    const env = {
      ...process.env,
      GIT_INDEX_FILE: join(temp, 'index'),
      GIT_NO_REPLACE_OBJECTS: '1',
      GIT_NO_LAZY_FETCH: '1',
    };
    const git = (args: string[], input?: Buffer): Buffer => {
      const result = spawnSync('git', [
        '-c', 'core.splitIndex=false',
        '-c', 'core.fsmonitor=false',
        '-c', 'core.protectHFS=true',
        '-c', 'core.protectNTFS=true',
        ...args,
      ], { env, input, maxBuffer: 32 * 1024 * 1024 });
      if (result.error || result.status !== 0) {
        const detail = result.error?.message || result.stderr?.subarray(0, 2048).toString().trim();
        throw new Error(`git ${args[0]} failed${detail ? `: ${detail}` : ''}`);
      }
      return result.stdout;
    };

    const format = git(['rev-parse', '--show-object-format']).toString().trim();
    if (format !== 'sha1' && format !== 'sha256') throw new Error('Unsupported Git object format');
    const oidLength = format === 'sha1' ? 40 : 64;
    const isOid = (oid: string) => oid.length === oidLength && !/[^0-9a-f]/i.test(oid);
    if (!isOid(source)) throw new Error('Expected a full source commit SHA');
    if (git(['cat-file', '-t', source]).toString().trim() !== 'commit') {
      throw new Error('Source SHA must identify a commit');
    }
    const sourceTree = git(['rev-parse', '--verify', `${source}^{tree}`]).toString().trim();
    if (!isOid(sourceTree)) throw new Error('Invalid source tree SHA');

    const listTree = (tree: string) => git(['ls-tree', '-r', '-z', '--full-tree', tree]);
    const entries = listTree(sourceTree);
    const included: Buffer[] = [];
    const missing = new Set(requiredPaths);
    let hasSkill = false;
    for (let start = 0; start < entries.length;) {
      const end = entries.indexOf(0, start);
      const tab = entries.indexOf(9, start);
      if (end < 0 || tab < 0 || tab >= end) throw new Error('Malformed git ls-tree record');

      const header = entries.toString('latin1', start, tab);
      const [mode, type, oid, extra] = header.split(' ');
      if ((mode !== '100644' && mode !== '100755') || type !== 'blob' || !oid || !isOid(oid) || extra !== undefined) {
        throw new Error(`Unsafe source tree entry: ${JSON.stringify(header)}`);
      }

      // Latin-1 maps bytes one-to-one for validation. Feed the original record back to Git.
      const path = entries.toString('latin1', tab + 1, end);
      const parts = path.split('/');
      if (path.includes('\\') || parts.some(part => !part || part === '.' || part === '..' || part.toLowerCase() === '.git')) {
        throw new Error(`Invalid source tree path: ${JSON.stringify(path)}`);
      }
      const inSkillDirectory = parts[0] === 'skills' && parts.length >= 3;
      if (requiredPaths.has(path) || inSkillDirectory) {
        included.push(entries.subarray(start, end + 1));
        missing.delete(path);
        if (inSkillDirectory && parts.length === 3 && parts[2] === 'SKILL.md') hasSkill = true;
      }
      start = end + 1;
    }
    if (missing.size) throw new Error(`Missing required distribution files: ${[...missing].join(', ')}`);
    if (!hasSkill) throw new Error('Missing skills/<directory>/SKILL.md');

    const indexInfo = Buffer.concat(included);
    git(['update-index', '-z', '--index-info'], indexInfo);
    const tree = git(['write-tree']).toString().trim();
    if (!isOid(tree)) throw new Error('Invalid distribution tree SHA');
    // Git can silently skip invalid index paths. Confirm the exact projection before publishing.
    if (!listTree(tree).equals(indexInfo)) throw new Error('Distribution tree entries differ from the projection');
    return tree;
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

try {
  const [source, ...extra] = process.argv.slice(2);
  if (!source || extra.length) throw new Error('Usage: build-distribution-tree.ts <full source commit SHA>');
  console.log(buildDistributionTree(source));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}

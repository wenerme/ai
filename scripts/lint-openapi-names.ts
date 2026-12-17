import { lstat, readdir } from "node:fs/promises";
import { basename, join, relative, resolve } from "node:path";

const maxDocumentBytes = 16 * 1024 * 1024;
const documentExtension = /\.(json|yaml|yml)$/i;
const openApi3Version = /^3\.\d+\.\d+(?:-[a-z\d.-]+)?(?:\+[a-z\d.-]+)?$/i;
// Unrelated fixtures can be templates rather than valid data documents. Use
// this hint only to decide whether a parse failure should block the lint.
const versionKey = /(?:^|[\r\n{,])[ \t]*["']?(?:openapi|swagger)["']?[ \t]*:/;

export function isCanonicalOpenApiName(name: string): boolean {
  return /^(?:[a-z0-9]+(?:-[a-z0-9]+)*\.)?openapi\.(json|yaml)$/.test(name);
}

export function isOpenApiDocument(path: string, text: string): boolean {
  const json = /\.json$/i.test(path);
  const candidate = versionKey.test(text) || isCanonicalOpenApiName(basename(path));
  let document: unknown;
  try {
    document = json ? JSON.parse(text) : Bun.YAML.parse(text);
  } catch {
    if (!candidate) return false;
    throw new Error(`Cannot parse YAML/JSON document ${JSON.stringify(path)}.`);
  }

  if (!document || typeof document !== "object" || Array.isArray(document)) return false;
  const root = document as Record<string, unknown>;
  return (
    (Object.hasOwn(root, "openapi") && typeof root.openapi === "string" && openApi3Version.test(root.openapi)) ||
    (Object.hasOwn(root, "swagger") && root.swagger === "2.0")
  );
}

async function* documents(dir: string): AsyncGenerator<{ path: string; name: string }> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* documents(path);
    else if (entry.isFile() && documentExtension.test(entry.name)) yield { path, name: entry.name };
  }
}

async function lintOpenApiNames(root: string) {
  if (!(await lstat(root)).isDirectory()) throw new Error("The skills root must be a real directory.");

  let count = 0;
  const invalid: string[] = [];
  const decoder = new TextDecoder();
  for await (const { path, name } of documents(root)) {
    const displayPath = relative(join(root, ".."), path);
    const bytes = await Bun.file(path).slice(0, maxDocumentBytes + 1).arrayBuffer();
    const text = decoder.decode(bytes);
    if (bytes.byteLength > maxDocumentBytes) {
      if (!versionKey.test(text) && !isCanonicalOpenApiName(name)) continue;
      throw new Error(`Cannot check ${JSON.stringify(displayPath)} because it exceeds the 16 MiB parse limit.`);
    }
    if (!isOpenApiDocument(displayPath, text)) continue;
    count++;
    if (!isCanonicalOpenApiName(name)) invalid.push(displayPath);
  }
  return { count, invalid: invalid.sort() };
}

if (import.meta.main) {
  try {
    const [root, ...extra] = process.argv.slice(2);
    if (extra.length) throw new Error("Usage: bun scripts/lint-openapi-names.ts [skills-directory]");
    const { count, invalid } = await lintOpenApiNames(root ? resolve(root) : join(import.meta.dir, "../skills"));
    if (invalid.length) {
      console.error("Invalid OpenAPI filenames. Use openapi.json, openapi.yaml, or <kebab-scope>.openapi.json|yaml.");
      for (const path of invalid) console.error(`  ${JSON.stringify(path)}`);
      process.exitCode = 1;
    } else {
      console.log(`OpenAPI filenames OK (${count} specs).`);
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : "OpenAPI filename check failed.");
    process.exitCode = 1;
  }
}

// What the rule tests share: which files exist, how they parse, and how a
// finding is matched against an exception list. Sources are read through the
// TypeScript parser, so a comment or a string that only mentions a rule is not
// code and cannot trigger it.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

const CODE = /\.[cm]?[jt]sx?$/;
const SKIPPED = new Set(['node_modules', 'dist']);

export interface Source {
  /** Relative to the repository root, with forward slashes. */
  file: string;
  tree: ts.SourceFile;
}

export interface Finding {
  file: string;
  line: number;
  /** The whole source line, trimmed. An exception names exactly this. */
  text: string;
}

export interface Exception {
  file: string;
  text: string;
  reason: string;
}

export const toRepoPath = (path: string): string => relative(ROOT, path).split(sep).join('/');

export function parse(file: string, text: string): Source {
  return { file, tree: ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true) };
}

/** Every `apps/<name>` and `packages/<name>` folder, found on disk so a new one is scanned unasked. */
export function workspaces(): string[] {
  return ['apps', 'packages'].flatMap((top) =>
    readdirSync(join(ROOT, top), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `${top}/${entry.name}`)
  );
}

/** The code files under a repository folder, at any depth. A folder that does not exist holds none. */
export function sourcesUnder(folder: string): Source[] {
  const start = join(ROOT, folder);
  if (!existsSync(start)) return [];
  return readdirSync(start, { withFileTypes: true }).flatMap((entry) => {
    const path = `${folder}/${entry.name}`;
    if (entry.isDirectory()) return SKIPPED.has(entry.name) ? [] : sourcesUnder(path);
    return CODE.test(entry.name) ? [parse(path, readFileSync(join(ROOT, path), 'utf8'))] : [];
  });
}

export function visit(node: ts.Node, each: (node: ts.Node) => void): void {
  each(node);
  ts.forEachChild(node, (child) => visit(child, each));
}

export function findingAt({ file, tree }: Source, position: number): Finding {
  const { line } = tree.getLineAndCharacterOfPosition(position);
  return { file, line: line + 1, text: tree.text.split('\n')[line]!.trim() };
}

/** One finding per line: two hits on a line are one thing to fix or to except. */
export function byLine(findings: Finding[]): Finding[] {
  return [...new Map(findings.map((f) => [`${f.file}:${f.line}`, f])).values()];
}

/**
 * Each exception excuses one line, so a second identical line is still a
 * finding, and an exception that excuses nothing is reported as stale.
 */
export function judge(findings: Finding[], exceptions: Exception[]): { unexcused: string[]; stale: string[] } {
  const unused = [...exceptions];
  const unexcused: string[] = [];
  for (const finding of byLine(findings)) {
    const at = unused.findIndex((e) => e.file === finding.file && e.text === finding.text);
    if (at === -1) unexcused.push(`${finding.file}:${finding.line}: ${finding.text}`);
    else unused.splice(at, 1);
  }
  return { unexcused, stale: unused.map((e) => `${e.file}: ${e.text}`) };
}

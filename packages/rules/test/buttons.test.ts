import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import ts from 'typescript';
import { ROOT, byLine, findingAt, judge, sourcesUnder, toRepoPath, visit, workspaces } from './source.js';
import type { Exception, Finding, Source } from './source.js';

// Rule 2: an off action is `aria-disabled`, never `disabled`, which drops the
// button out of the tab order and can take focus with it. Both clients spread
// shared props onto buttons, so a spread is judged by its type: the scan uses
// the type checker, not the attribute's spelling alone.

const EXCEPTIONS: Exception[] = [];

/**
 * Why a spread is a finding: it can carry `disabled`, or it cannot be read,
 * being `any` or open to any key through a string index signature.
 */
function spreadCanDisable(checker: ts.TypeChecker, expression: ts.Expression): boolean {
  const type = checker.getTypeAtLocation(expression);
  if (type.flags & ts.TypeFlags.Any) return true;
  return (type.isUnion() ? type.types : [type]).some(
    (t) => t.getProperty('disabled') !== undefined || checker.getIndexTypeOfType(t, ts.IndexKind.String) !== undefined
  );
}

function nativeDisabled(source: Source, checker: ts.TypeChecker): Finding[] {
  const found: Finding[] = [];
  visit(source.tree, (node) => {
    if (!ts.isJsxOpeningElement(node) && !ts.isJsxSelfClosingElement(node)) return;
    if (node.tagName.getText() !== 'button') return;
    for (const attribute of node.attributes.properties) {
      const hit = ts.isJsxSpreadAttribute(attribute)
        ? spreadCanDisable(checker, attribute.expression)
        : attribute.name.getText() === 'disabled';
      if (hit) found.push(findingAt(source, attribute.getStart()));
    }
  });
  return byLine(found);
}

/** The findings in a client, read through a program so that types resolve. */
function scanClient(client: string) {
  const config = ts.readConfigFile(join(ROOT, client, 'tsconfig.json'), ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, join(ROOT, client));
  const files = sourcesUnder(`${client}/src`).map((s) => s.file);
  const program = ts.createProgram(
    files.map((f) => join(ROOT, f)),
    options
  );
  const checker = program.getTypeChecker();
  const sources: Source[] = files.map((file) => ({ file, tree: program.getSourceFile(join(ROOT, file))! }));
  return { files, findings: sources.flatMap((s) => nativeDisabled(s, checker)) };
}

/** The detector over one in-memory file. */
function texts(code: string): string[] {
  const path = join(ROOT, 'snippet.tsx');
  const options: ts.CompilerOptions = { jsx: ts.JsxEmit.Preserve, strict: true, target: ts.ScriptTarget.ES2022, types: [] };
  const host = ts.createCompilerHost(options, true);
  const fromDisk = host.getSourceFile.bind(host);
  host.getSourceFile = (name, version, ...rest) =>
    name === path ? ts.createSourceFile(name, code, version, true) : fromDisk(name, version, ...rest);
  host.fileExists = (name) => name === path || ts.sys.fileExists(name);
  const program = ts.createProgram([path], options, host);
  const source = { file: toRepoPath(path), tree: program.getSourceFile(path)! };
  return nativeDisabled(source, program.getTypeChecker()).map((f) => f.text);
}

describe('the native-disabled detector', () => {
  it.each([
    'const a = <button disabled />;',
    'const a = <button type="button" disabled={false}>x</button>;',
    'const a = <button {...{ disabled: true }} />;',
    'const p = (off: boolean) => ({ disabled: off }); const a = <button {...p(true)} />;',
    'declare const off: boolean; const a = <button {...(off && { disabled: true })} />;',
    'declare const props: any; const a = <button {...props} />;',
    'declare const props: Record<string, unknown>; const a = <button {...props} />;',
    'const p = (off: boolean): { [name: string]: unknown } => ({ disabled: off }); const a = <button {...p(true)} />;',
  ])('sees %s', (code) => {
    expect(texts(code)).toEqual([code]);
  });

  it.each([
    "const a = <button aria-disabled=\"true\">x</button>;",
    "const p = { 'aria-disabled': true }; const a = <button {...p} />;",
    "const p = (off: boolean): { 'aria-disabled'?: 'true'; tabIndex?: number } => ({}); const a = <button {...p(true)} />;",
    'const a = <input disabled />;',
    '// <button disabled>\nconst a = 1;',
    "const rule = '<button disabled>';",
  ])('ignores %s', (code) => {
    expect(texts(code)).toEqual([]);
  });
});

describe('no client button is natively disabled', () => {
  const scans = workspaces()
    .filter((w) => w.startsWith('apps/') && w !== 'apps/server')
    .map(scanClient);
  const result = judge(
    scans.flatMap((s) => s.findings),
    EXCEPTIONS
  );

  it.each(['apps/pos', 'apps/back-office'])('finds .tsx sources in %s/src', (client) => {
    const files = scans.flatMap((s) => s.files);
    expect(files.filter((f) => f.startsWith(`${client}/src/`) && f.endsWith('.tsx'))).not.toHaveLength(0);
  });

  it('no `disabled` on a <button> outside the exceptions', () => {
    expect(result.unexcused).toEqual([]);
  });

  it('every exception still matches a line', () => {
    expect(result.stale).toEqual([]);
  });
});

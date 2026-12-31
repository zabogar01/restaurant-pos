import { readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { describe, expect, it } from 'vitest';
import ts from 'typescript';
import { ROOT, byLine, findingAt, judge, parse, sourcesUnder, visit, workspaces } from './source.js';
import type { Exception, Finding, Source } from './source.js';

// Rule 5: imports point one way. No app imports another app, no package imports
// an app, and nothing under src reads from a test or scripts folder.

const EXCEPTIONS: Exception[] = [];

/** Package name to folder, read from each workspace's package.json. */
const PACKAGES = new Map(
  workspaces().map((folder) => [
    (JSON.parse(readFileSync(join(ROOT, folder, 'package.json'), 'utf8')) as { name: string }).name,
    folder,
  ])
);

/** The repository path an import points at, or null for a third-party module. */
function target(from: string, specifier: string): string | null {
  if (specifier.startsWith('.')) return posix.join(posix.dirname(from), specifier);
  for (const [name, folder] of PACKAGES) {
    if (specifier === name || specifier.startsWith(`${name}/`)) return folder + specifier.slice(name.length);
  }
  return null;
}

function forbidden(from: string, to: string): boolean {
  const [fromTop, fromName, fromDir] = from.split('/');
  const [toTop, toName] = to.split('/');
  if (toTop === 'apps' && (fromTop === 'packages' || toName !== fromName)) return true;
  return fromDir === 'src' && /(^|\/)(test|scripts)(\/|$)/.test(to);
}

/** Every way a module names another: import, export from, import(), require() and import('…') types. */
function specifierOf(node: ts.Node): ts.Node | undefined {
  if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return node.moduleSpecifier;
  if (ts.isExternalModuleReference(node)) return node.expression;
  if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument)) return node.argument.literal;
  if (ts.isCallExpression(node)) {
    const { expression } = node;
    const loads =
      expression.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(expression) && expression.text === 'require');
    return loads ? node.arguments[0] : undefined;
  }
  return undefined;
}

/** `('x' as const)` loads what `'x'` loads: parentheses and type-only wrappers change no JavaScript. */
function unwrapped(node: ts.Node): ts.Node {
  return ts.isParenthesizedExpression(node) ||
    ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isNonNullExpression(node) ||
    ts.isTypeAssertionExpression(node)
    ? unwrapped(node.expression)
    : node;
}

function wrongWay(source: Source): Finding[] {
  const found: Finding[] = [];
  visit(source.tree, (node) => {
    const written = specifierOf(node);
    const specifier = written && unwrapped(written);
    if (!specifier || !ts.isStringLiteralLike(specifier)) return;
    const to = target(source.file, specifier.text);
    if (to !== null && forbidden(source.file, to)) found.push(findingAt(source, specifier.getStart()));
  });
  return byLine(found);
}

const texts = (file: string, code: string) => wrongWay(parse(file, code)).map((f) => f.text);

describe('the import detector', () => {
  it.each([
    ['apps/pos/src/a.ts', "import { x } from '../../back-office/src/x.js';"],
    ['apps/pos/src/a.ts', "import type { X } from '@pos/server';"],
    ['apps/pos/test/a.ts', "import { x } from '@pos/back-office-client/src/x.js';"],
    ['apps/pos/src/a.ts', "export * from '../../server/src/config.js';"],
    ['apps/pos/src/a.ts', "const x = await import('../../server/src/config.js');"],
    ['apps/pos/src/a.ts', "const x = require('../../server/src/config.js');"],
    ['apps/pos/src/a.ts', "type X = import('../../server/src/config.js').X;"],
    ['apps/pos/src/a.ts', "const x = await import(('../test/served-harness.js'));"],
    ['apps/pos/src/a.ts', "const x = await import('../test/served-harness.js' as const);"],
    ['apps/pos/src/a.ts', "const x = await import('../test/served-harness.js' satisfies string);"],
    ['apps/pos/src/a.ts', "const x = await import('../test/served-harness.js'!);"],
    ['apps/pos/src/a.ts', "const x = require(('../../server/src/config.js' as string)!);"],
    ['packages/money/src/a.ts', "import { x } from '../../../apps/pos/src/money.js';"],
    ['packages/money/test/a.ts', "import '@pos/server';"],
    ['apps/pos/src/a.ts', "import { x } from '../test/support.js';"],
    ['apps/server/src/db/a.ts', "import { x } from '../../scripts/provision.js';"],
    ['packages/money/src/a.ts', "import { x } from '@pos/api-client/test/support.js';"],
  ])('in %s sees %s', (file, code) => {
    expect(texts(file, code)).toEqual([code]);
  });

  it.each([
    ['apps/pos/src/a.ts', "import { x } from '@pos/money';"],
    ['apps/pos/src/a.ts', "import { x } from './session/api.js';"],
    ['apps/pos/test/a.ts', "import { x } from '../src/money.js';"],
    ['apps/pos/test/a.ts', "import { x } from './served-harness.js';"],
    ['apps/pos/src/a.ts', "import { it } from 'vitest';"],
    ['apps/pos/src/a.ts', "// import { x } from '../../server/src/config.js';"],
    ['apps/pos/src/a.ts', "const example = \"import x from '@pos/server'\";"],
  ])('in %s ignores %s', (file, code) => {
    expect(texts(file, code)).toEqual([]);
  });
});

describe('imports point one way', () => {
  const sources = workspaces().flatMap(sourcesUnder);
  const result = judge(sources.flatMap(wrongWay), EXCEPTIONS);

  it('knows the name of every app', () => {
    expect([...PACKAGES.values()]).toEqual(expect.arrayContaining(['apps/pos', 'apps/back-office', 'apps/server']));
  });

  it.each(['apps/pos', 'apps/back-office', 'apps/server', 'packages/money', 'packages/contracts', 'packages/api-client'])(
    'finds sources in %s/src',
    (workspace) => {
      expect(sources.filter((s) => s.file.startsWith(`${workspace}/src/`))).not.toHaveLength(0);
    }
  );

  it('no app imports an app, and src imports no test or script', () => {
    expect(result.unexcused).toEqual([]);
  });

  it('every exception still matches a line', () => {
    expect(result.stale).toEqual([]);
  });
});

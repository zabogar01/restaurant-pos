import { describe, expect, it } from 'vitest';
import ts from 'typescript';
import { byLine, findingAt, judge, parse, sourcesUnder, visit, workspaces } from './source.js';
import type { Exception, Finding, Source } from './source.js';

// Rule 3: one owner per piece of state. `suppliedX ?? localX` gives a piece of
// state two owners, chosen by whether the caller passed one.

const EXCEPTIONS: Exception[] = [];

/** Whether the value itself is something supplied: a name in its own chain, not an argument to it. */
function isSupplied(node: ts.Expression): boolean {
  if (ts.isIdentifier(node)) return /^supplied/i.test(node.text);
  if (ts.isPropertyAccessExpression(node)) return /^supplied/i.test(node.name.text) || isSupplied(node.expression);
  if (ts.isElementAccessExpression(node)) {
    const key = node.argumentExpression;
    return (ts.isStringLiteralLike(key) && /^supplied/i.test(key.text)) || isSupplied(node.expression);
  }
  if (
    ts.isCallExpression(node) ||
    ts.isParenthesizedExpression(node) ||
    ts.isNonNullExpression(node) ||
    ts.isAsExpression(node)
  ) {
    return isSupplied(node.expression);
  }
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken) {
    return isSupplied(node.left) || isSupplied(node.right);
  }
  return false;
}

function fallbacks(source: Source): Finding[] {
  const found: Finding[] = [];
  visit(source.tree, (node) => {
    if (!ts.isBinaryExpression(node)) return;
    const operator = node.operatorToken.kind;
    if (operator !== ts.SyntaxKind.QuestionQuestionToken && operator !== ts.SyntaxKind.QuestionQuestionEqualsToken) return;
    if (isSupplied(node.left)) found.push(findingAt(source, node.operatorToken.getStart()));
  });
  return byLine(found);
}

const texts = (code: string) => fallbacks(parse('x.tsx', code)).map((f) => f.text);

describe('the supplied-fallback detector', () => {
  it.each([
    'const s = suppliedStore ?? localStore;',
    'const s = props.suppliedSession ?? local;',
    "const s = props['suppliedStore'] ?? localStore;",
    "const s = props['suppliedStore']?.snapshot ?? local.snapshot;",
    'const s = suppliedStore?.snapshot ?? local.snapshot;',
    'const s = given ?? suppliedStore ?? localStore;',
    'suppliedStore ??= createStore();',
  ])('sees %s', (code) => {
    expect(texts(code)).toEqual([code]);
  });

  it.each([
    '// no `suppliedStore ?? localStore`\nconst a = 1;',
    "const rule = 'suppliedStore ?? localStore';",
    'const a = held ?? fallback;',
    "const a = props['held'] ?? fallback;",
    'const a = parse(suppliedText) ?? fallback;',
  ])('ignores %s', (code) => {
    expect(texts(code)).toEqual([]);
  });
});

describe('no client chooses between supplied and local state', () => {
  const clients = workspaces().filter((w) => w.startsWith('apps/') && w !== 'apps/server');
  const sources = clients.flatMap((w) => sourcesUnder(`${w}/src`));
  const result = judge(sources.flatMap(fallbacks), EXCEPTIONS);

  it.each(['apps/pos', 'apps/back-office'])('finds sources in %s/src', (client) => {
    expect(sources.filter((s) => s.file.startsWith(`${client}/src/`))).not.toHaveLength(0);
  });

  it('no `supplied… ??` outside the exceptions', () => {
    expect(result.unexcused).toEqual([]);
  });

  it('every exception still matches a line', () => {
    expect(result.stale).toEqual([]);
  });
});

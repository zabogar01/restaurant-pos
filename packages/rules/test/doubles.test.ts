import { describe, expect, it } from 'vitest';
import ts from 'typescript';
import { byLine, findingAt, judge, parse, sourcesUnder, visit, workspaces } from './source.js';
import type { Exception, Finding, Source } from './source.js';

// Rule 1 (B-1): no source converts to a double. A Number() on a money value
// silently rounds past 2^53. The scan cannot tell money from a count, so every
// conversion is a finding and the ones that are not money are listed below.

const EXCEPTIONS: Exception[] = [
  {
    file: 'apps/back-office/src/tables/model.ts',
    text: 'Number(b.isActive) - Number(a.isActive) ||',
    reason: 'a boolean turned into a sort key',
  },
  {
    file: 'apps/back-office/src/staff/fit.ts',
    text: 'const room = paneBox.bottom - element.getBoundingClientRect().top - parseFloat(getComputedStyle(pane).paddingBottom);',
    reason: 'a CSS length in pixels, for layout',
  },
  {
    file: 'apps/server/src/http/errors.ts',
    text: 'const char = String.fromCharCode(parseInt(hex, 16));',
    reason: 'two hex digits of a percent-encoded URL',
  },
  {
    file: 'apps/server/src/config.ts',
    text: 'const port = /^[0-9]{1,5}$/.test(value) ? Number(value) : NaN;',
    reason: 'a TCP port from the environment',
  },
  {
    file: 'apps/server/src/http/origin.ts',
    text: 'if (!/^[1-9][0-9]{0,4}$/.test(port) || Number(port) > 65535) {',
    reason: 'a TCP port in a configured origin',
  },
  {
    file: 'apps/server/src/domain/throttle.ts',
    text: "return { kind: 'THROTTLED', retryAfterSeconds: Number(bucket.retry_after_seconds) };",
    reason: 'a wait in seconds, from the database',
  },
  {
    file: 'apps/server/src/domain/throttle.ts',
    text: 'retryAfterSeconds: row.cooldown_started ? Number(row.retry_after_seconds) : null,',
    reason: 'a wait in seconds, from the database',
  },
  {
    file: 'apps/server/src/domain/back-office-credential.ts',
    text: "return { kind: 'THROTTLED', retryAfterSeconds: Number(decision.retry_after_seconds) };",
    reason: 'a wait in seconds, from the database',
  },
  {
    file: 'apps/server/src/domain/back-office-credential.ts',
    text: 'retryAfterSeconds: counted.cooldown_started ? Number(counted.retry_after_seconds) : null,',
    reason: 'a wait in seconds, from the database',
  },
];

const BY_NAME = new Set(['parseFloat', 'parseInt', 'toFixed']);
const GLOBALS = new Set(['globalThis', 'global', 'window', 'self']);

const isGlobal = (node: ts.Expression): boolean => ts.isIdentifier(node) && GLOBALS.has(node.text);

/** `Number.isInteger` and its like read a member of Number; they do not call it. */
const isReadFrom = (node: ts.Node): boolean =>
  ts.isPropertyAccessExpression(node.parent) && node.parent.expression === node;

/** `Number` called or handed on as a function. `Number.isInteger` and a property named Number are not. */
function isNumberFunction(node: ts.Identifier): boolean {
  if (node.text !== 'Number') return false;
  const parent = node.parent;
  if (ts.isPropertyAccessExpression(parent)) {
    if (parent.expression === node) return false;
    return isGlobal(parent.expression) && !isReadFrom(parent);
  }
  if (ts.isTypeReferenceNode(parent)) return false;
  if (ts.isPropertyAssignment(parent) || ts.isPropertySignature(parent)) return parent.name !== node;
  return true;
}

/** value['toFixed'](2), globalThis['Number'](x): the same conversions spelled with brackets. */
function isBracketedConversion(node: ts.StringLiteralLike): boolean {
  const parent = node.parent;
  if (!ts.isElementAccessExpression(parent) || parent.argumentExpression !== node) return false;
  if (BY_NAME.has(node.text)) return true;
  return node.text === 'Number' && isGlobal(parent.expression) && !isReadFrom(parent);
}

function conversions(source: Source): Finding[] {
  const found: Finding[] = [];
  visit(source.tree, (node) => {
    const hit =
      (ts.isIdentifier(node) && (BY_NAME.has(node.text) || isNumberFunction(node))) ||
      (ts.isStringLiteralLike(node) && isBracketedConversion(node));
    if (hit) found.push(findingAt(source, node.getStart()));
  });
  return byLine(found);
}

const texts = (code: string) => conversions(parse('x.tsx', code)).map((f) => f.text);

describe('the conversion detector', () => {
  it.each([
    'Number(line.amount)',
    'new Number(total)',
    'globalThis.Number(total)',
    'global.Number(total)',
    "globalThis['Number'](total)",
    "global['Number'](total)",
    'amounts.map(Number)',
    'parseFloat(s)',
    'Number.parseInt(s, 10)',
    'rate.toFixed(2)',
    "rate['toFixed'](2)",
  ])('sees %s', (code) => {
    expect(texts(code)).toEqual([code]);
  });

  it.each([
    '// never Number(money)\nconst a = 1;',
    '/* parseInt(x) */ const a = 1;',
    "const rule = 'no Number( and no toFixed';",
    'lineNumber(x); isNumber(y); Number.isInteger(z); z.number()',
    "globalThis.Number.isInteger(z); globalThis['Number'].isInteger(z); row['Number']",
    'const a = <p>Number(x)</p>;',
  ])('ignores %s', (code) => {
    expect(texts(code)).toEqual([]);
  });
});

describe('no source converts to a double', () => {
  const sources = workspaces().flatMap((w) => sourcesUnder(`${w}/src`));
  const result = judge(sources.flatMap(conversions), EXCEPTIONS);

  it.each(['apps/pos', 'apps/back-office', 'apps/server', 'packages/money', 'packages/contracts', 'packages/api-client'])(
    'finds sources in %s/src',
    (workspace) => {
      expect(sources.filter((s) => s.file.startsWith(`${workspace}/src/`))).not.toHaveLength(0);
    }
  );

  it('no Number, parseFloat, parseInt or toFixed outside the exceptions', () => {
    expect(result.unexcused).toEqual([]);
  });

  it('every exception still matches a line', () => {
    expect(result.stale).toEqual([]);
  });
});

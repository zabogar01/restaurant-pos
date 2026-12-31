import { describe, expect, it } from 'vitest';
import ts from 'typescript';
import { byLine, findingAt, judge, parse, sourcesUnder, visit } from './source.js';
import type { Exception, Finding, Source } from './source.js';

// Rule 4: now() is the transaction's start time, so after a lock wait it is in
// the past, and CURRENT_TIMESTAMP, LOCALTIMESTAMP and transaction_timestamp()
// are the same clock. Server SQL reads clock_timestamp(). SQL lives in strings,
// so every string and template in apps/server/src is read as SQL: its own text,
// decoded, without what it interpolates. TypeScript comments and SQL comments
// are not SQL. Migrations are out of scope.

const EXCEPTIONS: Exception[] = [
  {
    file: 'apps/server/src/domain/session.ts',
    text: 'ELSE now() + make_interval(secs => $5::int) END)',
    reason: 'reviewed: the INSERT that creates a session has no lock wait before it',
  },
  {
    file: 'apps/server/src/db/migrate.ts',
    text: 'applied_at timestamptz NOT NULL DEFAULT now()',
    reason: 'the migration runner stamping its own bookkeeping row',
  },
];

const TRANSACTION_CLOCK = /\b(?:now|transaction_timestamp)\s*\(\s*\)|\b(?:current_timestamp|localtimestamp)\b/gi;

// A quoted SQL value is matched first, so a `--` inside one does not start a comment.
const SQL_QUOTED_OR_COMMENT = /'(?:[^']|'')*'|--[^\n]*|\/\*[\s\S]*?\*\//g;

/** The same text with SQL comments blanked, so every position is unchanged. */
const withoutSqlComments = (sql: string) =>
  sql.replace(SQL_QUOTED_OR_COMMENT, (match) => (match.startsWith("'") ? match : match.replace(/[^\n]/g, ' ')));

/** Text as the database receives it, with the file position each character came from. */
interface Sql {
  text: string;
  at: number[];
}

// A line continuation, a \x or \u escape, any other escape, or one plain character.
const CHARACTER = /\\(?:(\r\n|[\n\r\u2028\u2029])|x([0-9a-fA-F]{2})|u\{([0-9a-fA-F]+)\}|u([0-9a-fA-F]{4})|([\s\S]))|[\s\S]/g;
const ESCAPED: Record<string, string> = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', '0': '\0' };

/** Appends the written text of one literal, decoding its escapes. */
function decode(sql: Sql, written: string, position: number): void {
  for (const match of written.matchAll(CHARACTER)) {
    const [whole, continuation, hex, braced, unicode, single] = match;
    if (continuation !== undefined) continue;
    const code = hex ?? braced ?? unicode;
    const character =
      code !== undefined ? String.fromCodePoint(parseInt(code, 16)) : single !== undefined ? (ESCAPED[single] ?? single) : whole;
    for (let unit = 0; unit < character.length; unit++) sql.at.push(position + match.index);
    sql.text += character;
  }
}

/** The SQL in a literal: a template's own text, with each interpolation left as a gap. */
function sqlIn(node: ts.StringLiteralLike | ts.TemplateExpression): Sql {
  const sql: Sql = { text: '', at: [] };
  const parts = ts.isTemplateExpression(node) ? [node.head, ...node.templateSpans.map((s) => s.literal)] : [node];
  for (const part of parts) {
    // A head or middle closes with `${`, everything else with one quote or brace.
    const closing = part.kind === ts.SyntaxKind.TemplateHead || part.kind === ts.SyntaxKind.TemplateMiddle ? 2 : 1;
    const start = part.getStart() + 1;
    decode(sql, part.getSourceFile().text.slice(start, part.getEnd() - closing), start);
    if (closing === 2) {
      sql.at.push(part.getEnd());
      sql.text += '$';
    }
  }
  return sql;
}

function bareNow(source: Source): Finding[] {
  const found: Finding[] = [];
  visit(source.tree, (node) => {
    if (!ts.isStringLiteralLike(node) && !ts.isTemplateExpression(node)) return;
    const sql = sqlIn(node);
    for (const match of withoutSqlComments(sql.text).matchAll(TRANSACTION_CLOCK)) {
      found.push(findingAt(source, sql.at[match.index]!));
    }
  });
  return byLine(found);
}

const lines = (code: string) => bareNow(parse('x.ts', code)).map((f) => f.line);

describe('the SQL clock detector', () => {
  it.each([
    "query('UPDATE t SET at = now()')",
    'query(`SELECT NOW ()`)',
    'query(`SELECT ${column}, now() FROM t`)',
    'query("SELECT \'--\', now()")',
    "query('SELECT\\nnow()')",
    'query(`SELECT\\tnow()`)',
    'query(`SELECT ${column}\\nFROM t WHERE at < now()`)',
    "query(`SELECT ${late ? 'now()' : 'at'} FROM t`)",
    "query('SELECT CURRENT_TIMESTAMP')",
    "query('SELECT current_timestamp(3)')",
    "query('SELECT LOCALTIMESTAMP')",
    "query('SELECT transaction_timestamp()')",
  ])('sees %s', (code) => {
    expect(lines(code)).toEqual([1]);
  });

  it('reports the line inside a template, not the line it opens on', () => {
    expect(lines('query(`UPDATE t\n  SET at = now()\n  WHERE id = $1`)')).toEqual([2]);
  });

  it('reports the source line, which an escaped newline does not add to', () => {
    expect(lines("query('SELECT 1\\n\\nFROM t\\nWHERE at < now()')")).toEqual([1]);
    expect(lines('query(`UPDATE t\\n\n  SET a = 1,\\n\n  at = now()`)')).toEqual([3]);
    // Enough escapes that an offset counted in decoded text would land a line early.
    expect(lines('query(`\\t\\t\\t\\t\\t\\t\\t\\tSELECT 1,\n now()`)')).toEqual([2]);
  });

  it.each([
    '// now() is wrong here\nconst a = 1;',
    'query(`SELECT 1 -- not now()\n`)',
    'query(`SELECT /* not now() */ 1`)',
    "query('SELECT clock_timestamp()')",
    "query('SELECT 1 -- now()')",
    "query('SELECT /* now() */ 1')",
    'query(`SELECT ${Date.now()}`)',
    'query(`SELECT 1 WHERE a = ${performance.now()} AND b = ${now()}`)',
    'const t = Date.now(); const u = performance.now();',
  ])('ignores %s', (code) => {
    expect(lines(code)).toEqual([]);
  });
});

describe('no server SQL reads now()', () => {
  const sources = sourcesUnder('apps/server/src');
  const result = judge(sources.flatMap(bareNow), EXCEPTIONS);

  it('finds the server sources, with the SQL in them', () => {
    expect(sources.filter((s) => s.tree.text.includes('clock_timestamp()'))).not.toHaveLength(0);
  });

  it('no bare now() outside the exceptions', () => {
    expect(result.unexcused).toEqual([]);
  });

  it('every exception still matches a line', () => {
    expect(result.stale).toEqual([]);
  });
});

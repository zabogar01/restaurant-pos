import { describe, expect, it } from 'vitest';
import ts from 'typescript';
import { byLine, findingAt, judge, parse, sourcesUnder, visit } from './source.js';
import type { Exception, Finding, Source } from './source.js';

// Rule 4: now() is the transaction's start time, so after a lock wait it is in
// the past. Server SQL reads clock_timestamp(). SQL lives in strings, so every
// string and template in apps/server/src is read as SQL; TypeScript comments
// and SQL comments are not. Migrations are out of scope.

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

// A quoted SQL value is matched first, so a `--` inside one does not start a comment.
const SQL_QUOTED_OR_COMMENT = /'(?:[^']|'')*'|--[^\n]*|\/\*[\s\S]*?\*\//g;

/** The same text with SQL comments blanked, so every position is unchanged. */
const withoutSqlComments = (sql: string) =>
  sql.replace(SQL_QUOTED_OR_COMMENT, (match) => (match.startsWith("'") ? match : match.replace(/[^\n]/g, ' ')));

function bareNow(source: Source): Finding[] {
  const found: Finding[] = [];
  visit(source.tree, (node) => {
    if (!ts.isStringLiteralLike(node) && !ts.isTemplateExpression(node)) return;
    // The source text, not the cooked value: positions then line up with the file.
    const sql = withoutSqlComments(node.getText());
    for (const match of sql.matchAll(/\bnow\s*\(\s*\)/gi)) {
      found.push(findingAt(source, node.getStart() + match.index));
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
  ])('sees %s', (code) => {
    expect(lines(code)).toEqual([1]);
  });

  it('reports the line inside a template, not the line it opens on', () => {
    expect(lines('query(`UPDATE t\n  SET at = now()\n  WHERE id = $1`)')).toEqual([2]);
  });

  it.each([
    '// now() is wrong here\nconst a = 1;',
    'query(`SELECT 1 -- not now()\n`)',
    'query(`SELECT /* not now() */ 1`)',
    "query('SELECT clock_timestamp()')",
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

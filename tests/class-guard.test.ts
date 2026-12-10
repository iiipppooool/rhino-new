import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Static guard on classes that fail WCAG AA.
 *
 * tests/contrast.test.ts proves which colours pass, but it cannot see a new
 * component that writes `text-muted/70`. That exact class shipped twice: once
 * in the original build and again in the spec strip, both caught only by an
 * axe run against a live page. This catches it at `npm test` instead.
 */
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.tsx') ? [p] : [];
  });
}

const files = walk('src');

test('finds source files to check', () => {
  assert.ok(files.length > 20, `expected plenty of tsx files, found ${files.length}`);
});

test('no text-muted below 75% opacity: those fail AA on every surface', () => {
  // text-muted is 7.58:1 on the base. At 70% it is 4.22:1 and at 60% 3.39:1.
  const bad = /text-muted\/(?:[0-9]|[1-6][0-9]|7[0-4])\b/;
  const hits = files
    .map((f) => ({ f, lines: readFileSync(f, 'utf8').split('\n') }))
    .flatMap(({ f, lines }) =>
      lines.map((l, i) => ({ f, n: i + 1, l })).filter(({ l }) => bad.test(l)),
    );
  assert.deepEqual(
    hits.map((h) => `${h.f}:${h.n}`),
    [],
    'use full-strength text-muted; faded variants fail WCAG AA',
  );
});

/*
 * There is deliberately no static test for accent-on-light here.
 *
 * Whether a `text-accent` sits inside a `bg-paper` section cannot be decided
 * by reading the file: the one on /boxing is in a dark section further down,
 * and a file-level check flags it as a failure. The live DOM scan measures
 * every text node against its real background and catches the true cases, so
 * that is where this belongs. A test that cannot tell a true positive from a
 * false one is worse than no test.
 */

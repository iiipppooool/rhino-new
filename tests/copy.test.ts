import { test } from 'node:test';
import assert from 'node:assert/strict';
import { workingDaysUnit, isTodo, TODO, todoHint } from '../src/config/site.ts';

test('one day is singular, everything else plural', () => {
  assert.equal(workingDaysUnit('1'), 'working day');
  assert.equal(workingDaysUnit(1), 'working day');
  assert.equal(workingDaysUnit(' 1 '), 'working day');
  assert.equal(workingDaysUnit('2'), 'working days');
  assert.equal(workingDaysUnit('10'), 'working days');
  assert.equal(workingDaysUnit('0'), 'working days');
});

test('TODO markers round trip', () => {
  const t = TODO('confirmed age guidance');
  assert.equal(isTodo(t), true);
  assert.equal(todoHint(t), 'confirmed age guidance');
});

test('a real value is never mistaken for a TODO', () => {
  for (const v of ['1', '75 minutes', 'info.vrhino@gmail.com', '', 'TO DO: something']) {
    assert.equal(isTodo(v), false, `${v} should not read as a TODO`);
  }
  assert.equal(isTodo(null), false);
  assert.equal(isTodo(undefined), false);
});

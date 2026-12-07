import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  assert.match(run(sample.input, sample.extra).text, /DNS.*80/);
  assert.throws(() => run('{{constructor}}', '{}'), /Missing variables/);
  assert.equal(run('{{a}}', '{"a":1,"b":2}').note, 'Unused variables: b');
});

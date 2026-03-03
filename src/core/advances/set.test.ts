import { equal } from 'node:assert';
import { test } from 'node:test';

import { set } from './set.js';

await test('Set', () => {
  equal(set(new Set()), true);
});

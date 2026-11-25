import { equal } from 'node:assert';
import { test } from 'node:test';

import { set } from './set.ts';

await test('Set', () => {
  equal(set(new Set()), true);
});

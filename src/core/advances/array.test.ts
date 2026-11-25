import { equal } from 'node:assert';
import { test } from 'node:test';

import { array } from './array.ts';

await test('Array', () => {
  equal(array([]), true);
});

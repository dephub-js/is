import { equal } from 'node:assert';
import { test } from 'node:test';

import { number } from './number.ts';

await test('Number', () => {
  equal(number(23), true);
});

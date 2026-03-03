import { equal } from 'node:assert';
import { test } from 'node:test';

import { boolean } from './boolean.js';

await test('Boolean', () => {
  equal(boolean(true), true);
});

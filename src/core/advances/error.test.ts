import { equal } from 'node:assert';
import { test } from 'node:test';

import { error } from './error.js';

await test('Error', () => {
  equal(error(new Error()), true);
});

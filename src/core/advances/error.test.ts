import { equal } from 'node:assert';
import { test } from 'node:test';

import { error } from './error.ts';

await test('Error', () => {
  equal(error(new Error()), true);
});

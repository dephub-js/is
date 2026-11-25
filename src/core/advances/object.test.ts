import { equal } from 'node:assert';
import { test } from 'node:test';

import { object } from './object.ts';

await test('Object', () => {
  equal(object(new Date()), true);
});

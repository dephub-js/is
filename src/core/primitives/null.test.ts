import { equal } from 'node:assert';
import { test } from 'node:test';

import { null as null_ } from './null.js';

await test('Null', () => {
  equal(null_(null), true);
});

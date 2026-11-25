import { equal } from 'node:assert';
import { test } from 'node:test';

import { null as null_ } from './null.ts';

await test('Null', () => {
  equal(null_(null), true);
});

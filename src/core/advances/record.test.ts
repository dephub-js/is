import { equal } from 'node:assert';
import { test } from 'node:test';

import { record } from './record.ts';

await test('Record', () => {
  equal(record({ a: 1 }), true);
});

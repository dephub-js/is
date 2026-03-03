import { equal } from 'node:assert';
import { test } from 'node:test';

import { record } from './record.js';

await test('Record', () => {
  equal(record({ a: 1 }), true);
});

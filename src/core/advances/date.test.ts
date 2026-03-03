import { equal } from 'node:assert';
import { test } from 'node:test';

import { date } from './date.js';

await test('Date', () => {
  equal(date(new Date()), true);
});

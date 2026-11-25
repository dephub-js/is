import { equal } from 'node:assert';
import { test } from 'node:test';

import { date } from './date.ts';

await test('Date', () => {
  equal(date(new Date()), true);
});

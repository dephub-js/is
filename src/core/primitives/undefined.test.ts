import { equal } from 'node:assert';
import { test } from 'node:test';

import { undefined as undefined_ } from './undefined.js';

await test('Undefined', () => {
  equal(undefined_(undefined), true);
});

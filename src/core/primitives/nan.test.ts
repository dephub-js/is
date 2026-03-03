import { equal } from 'node:assert';
import { test } from 'node:test';

import { nan } from './nan.js';

await test('Nan', () => {
  equal(nan(NaN), true);
});

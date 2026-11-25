import { equal } from 'node:assert';
import { test } from 'node:test';

import { nan } from './nan.ts';

await test('Nan', () => {
  equal(nan(NaN), true);
});

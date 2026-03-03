import { equal } from 'node:assert';
import { test } from 'node:test';

import { bigint } from './bigint.js';

await test('Bigint', () => {
  equal(bigint(10n), true);
});

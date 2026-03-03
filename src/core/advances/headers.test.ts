import { equal } from 'node:assert';
import { test } from 'node:test';

import { headers } from './headers.js';

await test('Headers', () => {
  equal(headers(new Headers()), true);
});

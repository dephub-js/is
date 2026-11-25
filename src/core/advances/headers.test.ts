import { equal } from 'node:assert';
import { test } from 'node:test';

import { headers } from './headers.ts';

await test('Headers', () => {
  equal(headers(new Headers()), true);
});

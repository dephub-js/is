import { equal } from 'node:assert';
import { test } from 'node:test';

import { response } from './response.ts';

await test('Response', () => {
  equal(response(new Response()), true);
});

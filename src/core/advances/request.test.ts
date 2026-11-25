import { equal } from 'node:assert';
import { test } from 'node:test';

import { request } from './request.ts';

await test('Request', () => {
  equal(request(new Request('htts://estarlincito.com')), true);
});

import { equal } from 'node:assert';
import { test } from 'node:test';

import { url } from './url.ts';

await test('Url', () => {
  equal(url(new URL('https://example.com')), true);
});

import { equal } from 'node:assert';
import { test } from 'node:test';

import { url } from './url.js';

await test('Url', () => {
  equal(url(new URL('https://example.com')), true);
});

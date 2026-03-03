import { equal } from 'node:assert';
import { test } from 'node:test';

import { regExp } from './regexp.js';

await test('Regexp', () => {
  equal(regExp(/x/), true);
});

import { equal } from 'node:assert';
import { test } from 'node:test';

import { string } from './string.js';

await test('String', () => {
  equal(string('Hello'), true);
});

import { equal } from 'node:assert';
import { test } from 'node:test';

import { symbol } from './symbol.js';

await test('Symbol', () => {
  equal(symbol(Symbol('$')), true);
});

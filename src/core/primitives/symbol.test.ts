import { equal } from 'node:assert';
import { test } from 'node:test';

import { symbol } from './symbol.ts';

await test('Symbol', () => {
  equal(symbol(Symbol('$')), true);
});

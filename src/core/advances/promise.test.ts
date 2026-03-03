import { equal } from 'node:assert';
import { test } from 'node:test';

import { promise } from './promise.js';

await test('Promise', () => {
  equal(promise(Promise.resolve()), true);
});

import { equal } from 'node:assert';
import { test } from 'node:test';

import { promise } from './promise.ts';

await test('Promise', () => {
  equal(promise(Promise.resolve()), true);
});

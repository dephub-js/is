import { equal } from 'node:assert';
import { test } from 'node:test';

import { promiseLike } from './promise-like.ts';

await test('Promise-like', () => {
  equal(promiseLike(Promise.resolve()), true);
});

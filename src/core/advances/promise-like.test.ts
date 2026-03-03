import { equal } from 'node:assert';
import { test } from 'node:test';

import { promiseLike } from './promise-like.js';

await test('Promise-like', () => {
  equal(promiseLike(Promise.resolve()), true);
});

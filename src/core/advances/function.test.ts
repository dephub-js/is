import { equal } from 'node:assert';
import { test } from 'node:test';

import { function as function_ } from './function.js';

await test('Function', () => {
  equal(
    function_(() => {}),
    true,
  );
});

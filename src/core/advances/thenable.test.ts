import { equal } from 'node:assert';
import { test } from 'node:test';

import { thenable } from './thenable.js';

await test('Thenable', () => {
  equal(thenable({ then: () => {} }), true);
});

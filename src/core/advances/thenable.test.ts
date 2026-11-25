import { equal } from 'node:assert';
import { test } from 'node:test';

import { thenable } from './thenable.ts';

await test('Thenable', () => {
  equal(thenable({ then: () => {} }), true);
});

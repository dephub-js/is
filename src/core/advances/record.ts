import type { TypeOf } from '#/core/utilities/types.ts';

import { object } from './object.ts';

/**
 * Type guard that checks if a value is a plain record/object literal (`{}` or `new Object()`).
 *
 * @param value - The value to check
 * @returns `true` if the value is a plain object with string keys and `unknown` values, `false` otherwise
 * @example
 *   if (is.record(maybe)) {
 *     // `maybe` is now narrowed to Record<string, unknown>
 *     console.log(Object.keys(maybe).length);
 *     maybe.someProp; // TypeScript knows it's a record
 *   }
 */
export function record(value: unknown): value is TypeOf<'record'> {
  if (object(value) === false) return false;

  const ctor = value.constructor;
  if (ctor === undefined) return true;
  if (typeof ctor !== 'function') return true;

  const prot = ctor.prototype;
  if (object(prot) === false) return false;

  if (Object.prototype.hasOwnProperty.call(prot, 'isPrototypeOf') === false) {
    return false;
  }
  return true;
}

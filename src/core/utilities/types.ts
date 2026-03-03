/** All non-primitive (object-like) types supported by the library */
export type Advance = TypeOf<
  | 'array'
  | 'arraybuffer'
  | 'blob'
  | 'dataview'
  | 'date'
  | 'error'
  | 'file'
  | 'formdata'
  | 'function'
  | 'headers'
  | 'map'
  | 'object'
  | 'promise'
  | 'record'
  | 'regexp'
  | 'request'
  | 'response'
  | 'set'
  | 'thenable'
  | 'url'
  | 'websocket'
>;

/** JavaScript primitive types */
export type Primtive = TypeOf<
  'bigint' | 'boolean' | 'null' | 'number' | 'string' | 'symbol' | 'undefined'
>;

/**
 * Type map for runtime type checking
 */
export type TypeMap = {
  array: unknown[];
  arraybuffer: ArrayBuffer;
  bigint: bigint;
  blob: Blob;
  boolean: boolean;
  dataview: DataView;
  date: Date;
  error: Error;
  file: File;
  formdata: FormData;
  function: (...args: unknown[]) => unknown;
  headers: Headers;
  map: Map<unknown, unknown>;
  nan: number;
  null: null;
  number: number;
  object: object;
  promise: Promise<unknown>;
  record: Record<PropertyKey, unknown>;
  regexp: RegExp;
  request: Request;
  response: Response;
  set: Set<unknown>;
  string: string;
  symbol: symbol;
  thenable: PromiseLike<unknown>;
  undefined: undefined;
  url: URL;
  websocket: WebSocket;
};

/**
 * Supported type names
 */
export type TypeName = keyof TypeMap;

/**
 * Extract type from type name
 * @template {TypeName} T
 */
export type TypeOf<T extends TypeName> = TypeMap[T];

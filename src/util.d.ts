/**
 * A polyfill for `Promise.withResolvers()`
 */
export declare function withResolvers<T>(): {
    promise: Promise<T>;
    resolve: (value: T | PromiseLike<T>) => void;
    reject: (reason?: unknown) => void;
};
/**
 * Get a value of `Symbol.toStringTag`
 * @param obj
 * @returns
 */
export declare function getStringTag(obj: unknown): string;
/**
 * Returns hash of a string
 * @param str string
 * @param algorithm hash algorithm default: `SHA-256`
 * @returns hash
 */
export declare function getHash(str: string, algorithm?: AlgorithmIdentifier): Promise<Uint8Array<ArrayBuffer>>;
/**
 * Encodes a text string as a valid component of a URI and compatible with RFC3986.
 * @param URIComponent
 * @returns
 */
export declare function encodeRFC3986URIComponent(URIComponent: string | number | boolean): string;
/**
 * Gets the unencoded version of an RFC3986-compatible encoded component of a URI.
 * @param encodedURIComponent
 * @throws An input string has '+'
 * @returns
 */
export declare function decodeRFC3986URIComponent(encodedURIComponent: string): string;
/**
 * Schedules execution of a one-time `callback` after `delay` milliseconds, and returns promise resolved by a return value of `callback`.
 * @param callback
 * @param delay
 * @returns
 */
export declare function setTimeoutPromise<T>(callback: () => T, delay?: number): Promise<T>;
/**
 * `Array.prototype.at()` with boundary check, nullable value is acceptable
 * @param array
 * @param index
 * @returns
 */
export declare function nullableStrictAt<T>(array: T[], index: number): T | undefined;
/**
 * `Array.prototype.at()` with boundary check and non-nullish check
 * @param array
 * @param index
 * @returns
 */
export declare function strictAt<T extends {}>(array: T[], index: number): T;
/**
 * The best sorting alorithm you've ever seen
 * @param array
 * @returns
 */
export declare function sleepSort(array: number[]): Promise<number[]>;
export declare function createWorker<T = unknown>(onmessage: (ev: MessageEvent<T>) => void, onerror?: (ev: ErrorEvent) => void): Worker;
export declare function createArrayLike<T>(length: number, fill?: T): ArrayLike<T>;
export declare function createRecord<K extends PropertyKey, V>(): Record<K, V>;

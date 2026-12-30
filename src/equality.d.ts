/**
 * Compare two objects with SameValueZero method
 * @param a
 * @param b
 * @returns
 */
export declare function sameValueZero(a: unknown, b: unknown): boolean;
/**
 * Judges whether two objects has the same (nested) properties \
 * Compares with SameValueZero, ignores symbol keys in an object
 * @returns
 */
export declare function isDeepStrictEqual(a: unknown, b: unknown): boolean;

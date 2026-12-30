export { residue, modPow } from './mod_pow';
/**
 * Extended Euclidean algorithm \
 * reference: https://qiita.com/angel_p_57/items/56a902cbd1fe519747bd
 *
 * @description `ax - by = gcd(a, b)`
 * @param a
 * @param b
 * @returns
 */
export declare function exEuclidean(a: bigint, b: bigint): {
    x: bigint;
    y: bigint;
    gcd: bigint;
};
/**
 * Returns factorial of an input \
 * ref: https://qiita.com/AkariLuminous/items/1b2e964ebabde9419224
 * @param n integer
 * @returns factorial of `n`
 */
export declare function factorial(n: bigint): bigint;
/**
 * 32-bit rorate (number)
 * @param value
 * @param rot
 * @returns
 */
export declare function rot32(value: number, rot: number): number;
/**
 * 64-bit rorate (bigint)
 * @param value
 * @param rot
 * @returns
 */
export declare function rot64(value: bigint, rot: bigint): bigint;
/**
 * Jacobi symbol `(a/n)`
 * @param a positive integer
 * @param n positive odd integer
 */
export declare function jacobiSymbol(a: bigint, n: bigint): bigint;
/**
 * Whether an input number is square
 * @param n
 * @returns
 */
export declare function isSquare(n: bigint): boolean;

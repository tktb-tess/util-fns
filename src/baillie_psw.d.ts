/**
 * Baillie-PSW primality test
 * @param n tested integer
 * @returns whether `n` is a prime
 */
export declare function bailliePSW(n: bigint): boolean;
/**
 * returns probable prime of `min` or more and less than `max`
 * @param min minimum
 * @param max upper limit
 * @returns
 */
export declare function getRandPrimeByRange(min: bigint, max: bigint): bigint;
/**
 * returns probable prime of `bitLength` bit
 * @param bitLength bit length of probable prime
 * @param fixed `true`: fixed to `bitLength`, `false` (default): variable bit length of `bitLength` or under
 * @returns
 */
export declare function getRandPrimeByBitLength(bitLength: number, fixed?: boolean): bigint;
/**
 * Decomposes a given integer into the sum of 2 square numbers
 * @param n
 * @returns
 */
export declare function cornacchia(n: bigint): [a: bigint, b: bigint] | null;

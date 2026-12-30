/**
 * Residue, but always a positive residue even `n` is negative
 * @param n
 * @param modulo
 * @returns
 */
export declare function residue(n: bigint, modulo: bigint): bigint;
/**
 * Calculates `base` ^ `exponent` (mod `modulo`)
 * @param base
 * @param exponent
 * @param modulo
 *
 */
export declare function modPow(base: bigint, exponent: bigint, modulo: bigint): bigint;

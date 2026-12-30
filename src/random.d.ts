/**
 * Generates 64-bit float RNG from 64-bit unsigned int RNG
 * @param getRandU64 function that returns a random 64-bit unsigned int
 * @returns function that returns a random 64-bit float
 */
export declare function floatRng(getRandU64: () => bigint): () => number;
/**
 * Returns random numbers with `length` bits or shorter, or just `length` bits
 * @param length bit length
 * @param fixed true: fixed length (just `length` bit only), \
 * false (default): variable length with `length` bits or shorter
 *
 */
export declare function getRandBIByBitLength(length: number, fixed?: boolean): bigint;
/**
 * Returns a random integer of `min` or more and less than `max`
 * @param min minimum
 * @param max upper limit
 * @returns
 */
export declare function getRandBIByRange(min: bigint, max: bigint): bigint;
/**
 * Returns an integer of `min` or more and less than `max`
 * @param min
 * @param max
 *
 */
export declare function getRndInt(min: number, max: number): number;

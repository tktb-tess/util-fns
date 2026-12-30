/**
 * Xoshiro256++ \
 * reference: https://prng.di.unimi.it/xoshiro256plusplus.c \
 * by David Blackman and Sebastiano Vigna
 */
export declare class XoshiroMinimal {
    #private;
    readonly bits = 64;
    static readonly name = "XoshiroMinimal";
    /**
     * @param seeds
     * `BigUint64Array` with length 4. \
     * if it is not given, initialized by default value
     * @example
     * // the following example is always initialized by the same seeds.
     * // not recommended
     * const rng = new XoshiroMinimal();
     *
     * // you should construct with random seeds.
     * const seed = crypto.getRandomValues(new BigUint64Array(4));
     * const betterRng = new XoshiroMinimal(seed);
     */
    constructor(seed?: BigUint64Array<ArrayBuffer>);
    get value(): bigint;
    readonly getRandU64: () => bigint;
    getRandU32(): number;
    readonly getBoundedRandU64: (bound: bigint) => bigint;
    getBoundedRandU32(bound: number): number;
    genRandU64s(step: number, bound?: bigint): Generator<bigint, void, unknown>;
    genRandU32s(step: number, bound?: number): Generator<number, void, unknown>;
    stream(byteLen: number): ReadableStream<Uint8Array<ArrayBuffer>>;
}

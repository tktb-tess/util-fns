/**
 * PCG-XSH-RR (Permuted congruential generator) \
 * reference: https://github.com/imneme/pcg-c-basic/blob/bc39cd76ac3d541e618606bcc6e1e5ba5e5e6aa3/pcg_basic.c \
 * by Melissa O'Neill
 */
export declare class PCGMinimal {
    #private;
    static readonly name = "PCGMinimal";
    /**
     * @param seeds
     * `BigUint64Array` with length 2 or longer. \
     * if it is not given, initialized by default value
     * @example
     * // The following example is always initialized by the same seeds.
     * // not recommended
     * const rng = new PCGMinimal();
     *
     * // You should construct with random seeds.
     * const seed = crypto.getRandomValues(new BigUint64Array(2));
     * const betterRng = new PCGMinimal(seed);
     */
    constructor(seeds?: BigUint64Array<ArrayBuffer>);
    /**
     *
     * @returns a random 32-bit unsigned integer
     */
    getRandU32(): number;
    /**
     * @returns a random 32-bit unsigned integer less than `bound`
     */
    getBoundedRandU32(bound: number): number;
    /**
     *
     * @param iterNum the number of needed random integers
     * @param bound upper limit
     * @returns
     * the iterator that generates random 32-bit unsigned integers `step` times \
     * if `bound` is given, random integers are less than `bound`
     */
    genRandU32s(iterNum: number, bound?: number): Generator<number, void, unknown>;
    stream(byteLen: number): ReadableStream<Uint8Array<ArrayBuffer>>;
}

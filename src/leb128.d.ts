/**
 * Encode bigint to LEB128
 * @param bigint
 * @returns
 */
export declare function encodeLEB128(bigint: bigint): Uint8Array<ArrayBuffer>;
/**
 * Decode LEB128 into bigint
 * @param LEB128
 * @returns
 */
export declare function decodeLEB128(LEB128: Uint8Array<ArrayBuffer>): bigint;

/**
 * Converts `Uint8Array` into an octal string \
 * Array length of input must be multiples of 3
 * @param bin a binary array
 * @returns
 */
export declare function toOct(bin: Uint8Array): string;
/**
 * Constructs `Uint8Array` from octal string \
 * String length must be multiples of 8
 * @param oct octal string
 */
export declare function fromOct(oct: string): Uint8Array<ArrayBuffer>;

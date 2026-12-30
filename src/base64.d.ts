export interface ToBase64Options {
    alphabet?: 'base64' | 'base64url';
    omitPadding?: boolean;
}
export interface FromBase64Options {
    alphabet?: 'base64' | 'base64url';
    lastChunkHandling?: 'loose' | 'strict' | 'stop-before-partial';
}
/**
 * Polyfill for `Uint8Array.prototype.toBase64()`
 * @param bin
 * @param options
 * @returns
 */
export declare function toBase64(bin: Uint8Array, options?: ToBase64Options): string;
/**
 * Polyfill for `Uint8Array.fromBase64()`
 * @param base64
 * @param options
 * @returns
 */
export declare function fromBase64(base64: string, options?: FromBase64Options): Uint8Array<ArrayBuffer>;

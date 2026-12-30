interface FixedUint8Array<B extends ArrayBufferLike, N extends number> extends Uint8Array<B> {
    readonly length: N;
    readonly byteLength: N;
}
declare const FixedUint8Array: {
    new: <N extends number>(length: N) => FixedUint8Array<ArrayBuffer, N>;
    fromBuffer: <B extends ArrayBufferLike, N extends number>(buffer: B, byteOffset: number, length: N) => FixedUint8Array<B, N>;
};
export { FixedUint8Array };

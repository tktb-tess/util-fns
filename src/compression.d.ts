/**
 * Compress binary data
 * @param raw
 * @param format
 * @returns
 */
export declare function compress(raw: BlobPart, format?: CompressionFormat): Promise<Uint8Array<ArrayBuffer>>;
/**
 * Decompress binary data
 * @param compressed
 * @param format
 * @returns
 */
export declare function decompress(compressed: Uint8Array<ArrayBuffer>, format?: CompressionFormat): Promise<Blob>;
/**
 * Compress string into Base64(URL)-encoded string
 * @param str
 * @param format default: `gzip`
 * @param encoding default: `base64`
 * @returns
 */
export declare function compressString(str: BlobPart, format?: CompressionFormat, encoding?: 'base64' | 'base64url'): Promise<string>;
/**
 * Decompress Base64(URL)-encoded data
 * @param compressedString
 * @param format default: `gzip`
 * @param encoding default: `base64`
 * @returns
 */
export declare function decompressString(compressedString: string, format?: CompressionFormat, encoding?: 'base64' | 'base64url'): Promise<Blob>;

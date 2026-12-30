interface EncodeTable {
    readonly 6: readonly string[];
    readonly 14: readonly string[];
}
interface DecodeTable {
    readonly 6: Readonly<Record<string, number>>;
    readonly 14: Readonly<Record<string, number>>;
}
export type BitLength = keyof EncodeTable;
export declare function getETable(): EncodeTable;
export declare function getDTable(): DecodeTable;
export {};

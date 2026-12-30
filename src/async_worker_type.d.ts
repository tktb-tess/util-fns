declare const __ID_BRAND: unique symbol;
export type ID = string & {
    readonly [__ID_BRAND]: unknown;
};
export interface WorkerMessage<T> {
    readonly value: T;
    readonly id: ID;
}
interface WorkerBase {
    readonly id: ID;
}
export interface WorkerSucceededResult<T> extends WorkerBase {
    readonly success: true;
    readonly value: T;
}
export interface WorkerFailedResult extends WorkerBase {
    readonly success: false;
    readonly error: unknown;
}
export {};

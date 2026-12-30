import type { WorkerSucceededResult, WorkerFailedResult, WorkerMessage } from './async_worker_type';
export type WorkerResult<T> = WorkerSucceededResult<T> | WorkerFailedResult;
export type { WorkerMessage };
export declare class AsyncWorker<TPost = unknown, TRecv = unknown> {
    #private;
    static readonly name = "AsyncWorker";
    constructor(worker: Worker);
    /**
     * sends a message to the worker, and returns promise resolved by message from worker
     * @param message
     * @param options
     */
    postMessage(message: TPost, options?: StructuredSerializeOptions): Promise<TRecv>;
}

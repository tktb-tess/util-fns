import type { ID } from './async_worker_type';
/**
 * Must be used in Worker
 * @param value
 * @param id
 */
export declare function postSuccess<TRecv>(value: TRecv, id: ID): void;
/**
 * Must be used in Worker
 * @param error
 * @param id
 */
export declare function postFailed(error: unknown, id: ID): void;

import type { WorkerSucceededResult, WorkerFailedResult, ID } from './async_worker_type';

const isInsideOfWorker = () =>
  typeof window === 'undefined' && typeof self !== 'undefined' && 'importScripts' in self;

/**
 * Must be used in Worker
 * @param value
 * @param id
 */
export function postSuccess<TRecv>(value: TRecv, id: ID) {
  if (!isInsideOfWorker()) {
    throw Error('This function must be used in Worker');
  }

  const p: WorkerSucceededResult<TRecv> = {
    success: true,
    value,
    id,
  };

  self.postMessage(p);
}

/**
 * Must be used in Worker
 * @param error
 * @param id
 */
export function postFailed(error: unknown, id: ID) {
  if (!isInsideOfWorker()) {
    throw Error('This function must be used in Worker');
  }

  const p: WorkerFailedResult = {
    success: false,
    error,
    id,
  };

  self.postMessage(p);
}

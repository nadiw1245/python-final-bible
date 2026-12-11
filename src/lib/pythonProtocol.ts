/** Messages between the page (pyodideRunner.ts) and the Python worker (python.worker.ts). */

export type RunKind = 'run' | 'trace';

/** Page -> worker: run one program. The worker runs jobs one at a time, in order. */
export interface RunRequest {
  type: 'run';
  id: number;
  kind: RunKind;
  code: string;
  stdin: string[];
}

export type WorkerResult =
  | { kind: 'run'; ok: boolean; stdout: string; stderr: string }
  | { kind: 'trace'; json: string };

/** Worker -> page. */
export type WorkerMessage =
  /** Loading progress, shown while the job waits for Python or packages. */
  | { type: 'status'; id: number; text: string }
  /** The program itself starts now: the time limit counts from here. */
  | { type: 'started'; id: number }
  /** Output the program printed since the last 'stdout' message. */
  | { type: 'stdout'; id: number; text: string }
  /** Trace steps recorded so far (JSON), sent when the tracer stops recording. */
  | { type: 'steps'; id: number; json: string }
  | { type: 'done'; id: number; result: WorkerResult }
  /** Python could not run the job at all (for example, it could not be downloaded). */
  | { type: 'failed'; id: number; message: string };

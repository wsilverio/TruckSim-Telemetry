import { existsSync } from 'node:fs';

export interface TSTConfig {
  /** Name/path of the shared memory */
  sharedMemoryName?: string;
}

export const createConfig = function(): Required<TSTConfig> {
  if ('win32' === process.platform) {
    return { sharedMemoryName: 'Local\\SCSTelemetry' };
  }

  if (existsSync('/dev/shm/snap.steam/SCSTelemetry')) {
    return { sharedMemoryName: 'snap.steam/SCSTelemetry' };
  }

  return { sharedMemoryName: 'SCSTelemetry' };
};
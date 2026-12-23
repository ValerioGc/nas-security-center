import type { CipherStatus } from '@/types';

export function cipherStatus(change: Partial<CipherStatus> = {}): CipherStatus {
  return {
    available: true,
    installed: true,
    version: '0.1.0',
    enabled: true,
    running: true,
    active: true,
    recovery: 'AB12CD34',
    operation: { phase: '', error: null },
    ...change,
  };
}

export const WORDS = Array.from({ length: 24 }, (_, index) => `word${index + 1}`);

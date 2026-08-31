import { createContext, type Context } from 'react';

export function createHmrContext<T>(key: string, defaultValue: T): Context<T> {
  const globalStore = globalThis as typeof globalThis &
    Record<string, Context<T> | undefined>;
  const storeKey = `__brainbattle_ctx_${key}`;
  if (!globalStore[storeKey]) {
    globalStore[storeKey] = createContext(defaultValue);
  }
  return globalStore[storeKey];
}

"use client";

import { useCallback, useEffect, useState } from "react";

interface AsyncState<T> {
  data: T | undefined;
  error: unknown;
  /** The fetcher the current `data`/`error` belongs to. */
  source: unknown;
}

export interface AsyncData<T> {
  data: T | undefined;
  error: unknown;
  isLoading: boolean;
  reload: () => void;
}

/**
 * Runs `fetcher` whenever its identity changes (memoize it with useCallback)
 * and exposes the latest result. Used by containers to talk to repository ports.
 */
export function useAsyncData<T>(fetcher: () => Promise<T>): AsyncData<T> {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState<AsyncState<T>>({
    data: undefined,
    error: undefined,
    source: undefined,
  });

  useEffect(() => {
    let cancelled = false;
    fetcher().then(
      (data) => {
        if (!cancelled) setState({ data, error: undefined, source: fetcher });
      },
      (error: unknown) => {
        if (!cancelled) setState({ data: undefined, error, source: fetcher });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [fetcher, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);

  // Keep showing the previous data while a newer request is in flight.
  return {
    data: state.data,
    error: state.error,
    isLoading: state.source !== fetcher,
    reload,
  };
}

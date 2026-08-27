import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { getMetadata } from '../services/api';
import type { MetadataResponse } from '../types/api';

type MetadataContextValue = {
  metadata: MetadataResponse | null;
  loading: boolean;
  error: string | null;
  refreshMetadata: () => Promise<void>;
};

const MetadataContext = createContext<MetadataContextValue | undefined>(undefined);

export function MetadataProvider({ children }: { children: ReactNode }) {
  const [metadata, setMetadata] = useState<MetadataResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshMetadata = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      setMetadata(await getMetadata());
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Unable to load app information.';
      console.error('Failed to load API metadata:', requestError);
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshMetadata();
  }, [refreshMetadata]);

  const value = useMemo(
    () => ({ metadata, loading, error, refreshMetadata }),
    [metadata, loading, error, refreshMetadata],
  );

  return <MetadataContext.Provider value={value}>{children}</MetadataContext.Provider>;
}

export function useMetadata(): MetadataContextValue {
  const context = useContext(MetadataContext);
  if (!context) throw new Error('useMetadata must be used inside MetadataProvider.');
  return context;
}

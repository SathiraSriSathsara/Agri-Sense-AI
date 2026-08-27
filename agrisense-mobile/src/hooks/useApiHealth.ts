import { useCallback, useEffect, useState } from 'react';

import { getHealth } from '../services/api';

export type ApiHealthStatus = 'checking' | 'online' | 'offline';

export function useApiHealth() {
  const [status, setStatus] = useState<ApiHealthStatus>('checking');

  const refreshHealth = useCallback(async () => {
    setStatus('checking');
    try {
      await getHealth();
      setStatus('online');
    } catch (error) {
      console.error('API health check failed:', error);
      setStatus('offline');
    }
  }, []);

  useEffect(() => {
    void refreshHealth();
  }, [refreshHealth]);

  return { status, refreshHealth };
}

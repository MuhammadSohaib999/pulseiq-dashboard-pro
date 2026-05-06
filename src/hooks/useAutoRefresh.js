import { useState, useEffect, useCallback } from 'react';

export function useAutoRefresh(intervalMs = 30000, enabled = true) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  const triggerRefresh = useCallback(() => {
    setIsRefreshing(true);
    // Simulate network delay 10x faster (e.g. 50ms instead of 500ms)
    setTimeout(() => {
      setIsRefreshing(false);
      setLastRefreshed(new Date());
    }, 50);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const interval = setInterval(() => {
      triggerRefresh();
    }, intervalMs);
    return () => clearInterval(interval);
  }, [intervalMs, triggerRefresh, enabled]);

  return { isRefreshing, lastRefreshed, triggerRefresh };
}

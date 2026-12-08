import { useEffect, useState } from 'react';

export default function useFetch(url) {
  const [requestVersion, setRequestVersion] = useState(0);
  const [result, setResult] = useState(null);
  const activeResult = result?.url === url && result?.version === requestVersion ? result : null;

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (HTTP ${response.status}).`);
        const data = await response.json();
        if (!controller.signal.aborted) {
          setResult({ url, version: requestVersion, data, error: null });
        }
      } catch (error) {
        if (!controller.signal.aborted && error.name !== 'AbortError') {
          setResult({ url, version: requestVersion, data: null, error: error.message });
        }
      }
    }

    load();
    return () => controller.abort();
  }, [url, requestVersion]);

  return {
    data: activeResult?.data ?? null,
    loading: Boolean(url) && !activeResult,
    error: activeResult?.error ?? null,
    refetch: () => setRequestVersion((current) => current + 1),
  };
}

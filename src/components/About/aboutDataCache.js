import { useCallback, useEffect, useState } from "react";

const aboutData = new Map();
const pendingRequests = new Map();

const hasCachedAboutData = (key) => aboutData.has(key);

const getCachedAboutData = (key) => aboutData.get(key);

const loadAboutData = (key, fetcher) => {
  if (aboutData.has(key)) {
    return Promise.resolve(aboutData.get(key));
  }

  if (pendingRequests.has(key)) {
    return pendingRequests.get(key);
  }

  const request = fetcher()
    .then((data) => {
      aboutData.set(key, data);
      return data;
    })
    .finally(() => pendingRequests.delete(key));

  pendingRequests.set(key, request);
  return request;
};

export const useCachedAboutData = (key, fetcher) => {
  const [data, setData] = useState(() => getCachedAboutData(key));
  const [loading, setLoading] = useState(() => !hasCachedAboutData(key));
  const [error, setError] = useState(null);

  const retry = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await loadAboutData(key, fetcher);
      setData(result);
      return result;
    } catch (requestError) {
      console.error(`Error loading About ${key}:`, requestError);
      setError(requestError);
      return undefined;
    } finally {
      setLoading(false);
    }
  }, [fetcher, key]);

  useEffect(() => {
    if (hasCachedAboutData(key)) {
      setData(getCachedAboutData(key));
      setLoading(false);
      return undefined;
    }

    let active = true;
    setLoading(true);

    loadAboutData(key, fetcher)
      .then((result) => {
        if (active) setData(result);
      })
      .catch((requestError) => {
        if (active) {
          console.error(`Error loading About ${key}:`, requestError);
          setError(requestError);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetcher, key]);

  return { data, loading, error, retry };
};

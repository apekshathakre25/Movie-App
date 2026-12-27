import { useCallback, useEffect, useRef, useState } from "react";
import axios from "./Axios";

// TMDB rejects any page above this, whatever total_pages says.
const MAX_PAGE = 500;

// Loads a TMDB list page by page, starting again at page 1 when the url changes.
const usePagedList = (url) => {
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const nextPage = useRef(1);
  const currentList = useRef(0);

  const loadMore = useCallback(async () => {
    const list = currentList.current;
    const page = nextPage.current;
    setError(null);

    try {
      const { data } = await axios.get(url, { params: { page } });
      // The filter changed while we were waiting, so drop this old response.
      if (list !== currentList.current) return;

      setItems((prev) => (page === 1 ? data.results : [...prev, ...data.results]));
      setHasMore(page < Math.min(data.total_pages, MAX_PAGE));
      nextPage.current = page + 1;
    } catch (err) {
      if (list !== currentList.current) return;
      console.error("Error loading list:", err);
      setError("Could not load this list. Please try again.");
    }
  }, [url]);

  useEffect(() => {
    nextPage.current = 1;
    setItems([]);
    setHasMore(true);
    loadMore();
    return () => {
      currentList.current += 1;
    };
  }, [loadMore]);

  return { items, hasMore, error, loadMore };
};

export default usePagedList;

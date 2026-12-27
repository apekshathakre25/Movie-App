import { useRef, useState } from "react";
import axios from "./Axios";

const picksPerTurn = 3;
const maxPages = 5;

const shuffle = (list) => {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

// The last picks, kept so they are still there after opening a movie and
// coming back.
let lastPicks = null;

// Suggests a few random movies from a TMDB search. Movies don't repeat until
// every match has been shown.
const useTonightPicks = (url) => {
  const [picks, setPicks] = useState(lastPicks);
  const [loadingUrl, setLoadingUrl] = useState(null);
  const [errorUrl, setErrorUrl] = useState(null);
  const latest = useRef(0);

  const pick = async () => {
    const request = ++latest.current;
    setLoadingUrl(url);
    setErrorUrl(null);

    try {
      const previous = picks?.url === url ? picks : null;
      let queue = previous?.queue ?? [];
      let pages = previous?.pages ?? [1];
      let found = previous?.found ?? [];

      while (queue.length < picksPerTurn && pages.length > 0) {
        const [page, ...rest] = pages;
        const { data } = await axios.get(url, { params: { page } });
        if (request !== latest.current) return;

        const isNew = (movie) => !found.some(({ id }) => id === movie.id);
        const movies = shuffle(data.results.filter(isNew));
        found = [...found, ...movies];
        queue = [...queue, ...movies];
        // The first page tells us how many more there are to draw from.
        pages = previous || page !== 1
          ? rest
          : shuffle(
              Array.from(
                { length: Math.min(data.total_pages, maxPages) - 1 },
                (_, i) => i + 2
              )
            );
      }

      // Everything has been shown, so start again in a new order.
      if (queue.length === 0) queue = shuffle(found);

      lastPicks = {
        url,
        movies: queue.slice(0, picksPerTurn),
        queue: queue.slice(picksPerTurn),
        pages,
        found,
      };
      setPicks(lastPicks);
    } catch (error) {
      if (request !== latest.current) return;
      console.error("Error finding movies:", error);
      setErrorUrl(url);
    }
    setLoadingUrl(null);
  };

  // Picks made with other choices no longer apply.
  const current = picks?.url === url ? picks : null;
  return {
    movies: current?.movies ?? null,
    hasOthers: current ? current.found.length > picksPerTurn || current.pages.length > 0 : false,
    loading: loadingUrl === url,
    error: errorUrl === url,
    pick,
  };
};

export default useTonightPicks;

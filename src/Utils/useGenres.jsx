import { useEffect, useState } from "react";
import axios from "./Axios";

const cache = {};

// Genres for "movie" or "tv". They rarely change, so load them once per visit.
const useGenres = (mediaType) => {
  const [genres, setGenres] = useState(cache[mediaType] || []);

  useEffect(() => {
    if (cache[mediaType]) return;
    let active = true;
    axios
      .get(`/genre/${mediaType}/list`)
      .then(({ data }) => {
        cache[mediaType] = data.genres;
        if (active) setGenres(data.genres);
      })
      .catch((error) => console.error("Error loading genres:", error));
    return () => {
      active = false;
    };
  }, [mediaType]);

  return genres;
};

export default useGenres;

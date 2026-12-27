import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../Utils/Axios";
import { listUrl } from "../Utils/listUrl";
import HorizontalCards from "./HorizontalCards";
import { RowSkeleton } from "./Skeletons";

// Popular movies of one genre. Loads when it is about to scroll into view.
const GenreRow = ({ genre, title }) => {
  const [movies, setMovies] = useState(null);
  const [error, setError] = useState(false);
  const row = useRef(null);

  const load = useCallback(async () => {
    setError(false);
    try {
      const { data } = await axios.get(
        listUrl("movie", "popular", { genre })
      );
      setMovies(data.results);
    } catch (err) {
      console.error(`Error loading ${title}:`, err);
      setError(true);
    }
  }, [genre, title]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      },
      // Starts a little early in browsers that support it.
      { scrollMargin: "300px" }
    );
    observer.observe(row.current);
    return () => observer.disconnect();
  }, [load]);

  return (
    <section ref={row} className="genre-row">
      <div className="flex items-center justify-between px-5">
        <h2 className="text-xl lg:text-2xl text-zinc-400 font-semibold">
          {title}
        </h2>
        <Link
          to={`/movie?category=popular&genre=${genre}`}
          aria-label={`See all ${title}`}
          className="text-[#a59bff] hover:text-white"
        >
          See all
        </Link>
      </div>
      {error ? (
        <p role="alert" className="p-5 text-zinc-300">
          Could not load these movies.{" "}
          <button
            type="button"
            onClick={load}
            className="text-[#a59bff] hover:text-white"
          >
            Try again
          </button>
        </p>
      ) : movies ? (
        <HorizontalCards data={movies} mediaType="movie" />
      ) : (
        <RowSkeleton />
      )}
    </section>
  );
};

export default GenreRow;

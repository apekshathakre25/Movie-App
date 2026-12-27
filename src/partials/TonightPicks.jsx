import { Link } from "react-router-dom";
import { imageUrl } from "../Utils/imageUrl";
import WatchlistButton from "./WatchlistButton";

const TonightPicks = ({ movies }) => (
  <div className="picks grid gap-6 lg:grid-cols-3">
    {movies.map((movie) => (
      <article
        key={movie.id}
        className="relative rounded-lg overflow-hidden bg-zinc-900"
      >
        <Link to={`/movie/details/${movie.id}`} className="block h-full">
          <img
            className="w-full aspect-video object-cover"
            src={
              movie.backdrop_path
                ? imageUrl(movie.backdrop_path, "w780")
                : imageUrl(movie.poster_path, "w500")
            }
            alt=""
          />
          <div className="p-5">
            <h3 className="text-xl font-semibold text-white">{movie.title}</h3>
            <p className="mt-1 text-sm text-zinc-400">
              <span className="text-yellow-500">
                <i className="ri-star-fill"></i>{" "}
                {(movie.vote_average * 10).toFixed()}%
              </span>{" "}
              • {movie.release_date?.slice(0, 4)}
            </p>
            <p className="mt-3 text-zinc-300 line-clamp-4">{movie.overview}</p>
          </div>
        </Link>
        <WatchlistButton
          item={movie}
          mediaType="movie"
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#6556CD] duration-300"
        />
      </article>
    ))}
  </div>
);

export default TonightPicks;

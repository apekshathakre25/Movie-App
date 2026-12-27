import { useCallback, useEffect, useState } from "react";
import axios from "../Utils/Axios";
import { imageUrl } from "../Utils/imageUrl";
import SectionTitle from "./SectionTitle";

const Episodes = ({ showId, season }) => {
  const [episodes, setEpisodes] = useState(null);
  const [error, setError] = useState(false);

  const load = useCallback(
    async (signal) => {
      setError(false);
      try {
        const { data } = await axios.get(
          `/tv/${showId}/season/${season.season_number}`,
          { signal }
        );
        setEpisodes(data.episodes);
      } catch (err) {
        if (signal?.aborted) return;
        console.error("Error loading episodes:", err);
        setError(true);
      }
    },
    [showId, season.season_number]
  );

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  if (error) {
    return (
      <p role="alert" className="p-4 text-center text-zinc-300">
        Could not load the episodes.{" "}
        <button
          type="button"
          onClick={() => load()}
          className="text-[#a59bff] hover:text-white"
        >
          Try again
        </button>
      </p>
    );
  }
  if (!episodes) {
    return <p className="p-4 text-center text-zinc-400">Loading episodes...</p>;
  }
  if (episodes.length === 0) {
    return <p className="p-4 text-center text-zinc-400">No episodes listed yet.</p>;
  }

  return (
    <ol className="max-h-[70vh] overflow-y-auto flex flex-col gap-4 bg-black/50 rounded-lg p-4 text-white">
      {episodes.map((episode) => (
        <li key={episode.id} className="flex flex-col sm:flex-row gap-4">
          <img
            className="shrink-0 w-full sm:w-52 aspect-video object-cover rounded-md"
            src={imageUrl(episode.still_path, "w300")}
            loading="lazy"
            alt=""
          />
          <div>
            <h3 className="font-semibold text-lg">
              {episode.episode_number}. {episode.name}
            </h3>
            <p className="text-sm text-zinc-400">
              {[
                episode.air_date,
                episode.runtime && `${episode.runtime} Min`,
                episode.vote_average > 0 &&
                  `${(episode.vote_average * 10).toFixed()}%`,
              ]
                .filter(Boolean)
                .join(" • ")}
            </p>
            <p className="mt-2 text-sm lg:text-base">{episode.overview}</p>
          </div>
        </li>
      ))}
    </ol>
  );
};

// Season posters. Picking one loads and shows its episodes underneath.
const Seasons = ({ showId, seasons }) => {
  const [openId, setOpenId] = useState(null);
  const open = seasons.find((season) => season.id === openId);

  return (
    <section className="seasons">
      <SectionTitle>Seasons</SectionTitle>
      {seasons.length === 0 ? (
        <p className="p-4 text-center text-zinc-400">No seasons listed yet.</p>
      ) : (
        <p className="mt-2 text-center text-zinc-400">
          Pick a season to see its episodes
        </p>
      )}
      <div className="flex gap-5 overflow-x-auto p-5">
        {seasons.map((season) => (
          <button
            key={season.id}
            type="button"
            aria-expanded={season.id === openId}
            onClick={() => setOpenId(season.id === openId ? null : season.id)}
            className="shrink-0 w-[15vh] flex flex-col items-center"
          >
            <img
              className={`w-full h-[22vh] object-cover rounded-md ring-4 duration-300 ${
                season.id === openId
                  ? "ring-[#6556CD]"
                  : "ring-transparent hover:ring-zinc-500"
              }`}
              src={imageUrl(season.poster_path, "w342")}
              loading="lazy"
              alt=""
            />
            <span className="text-lg text-zinc-300 mt-3 font-semibold">
              {season.name}
            </span>
          </button>
        ))}
      </div>
      {open && <Episodes key={open.id} showId={showId} season={open} />}
    </section>
  );
};

export default Seasons;

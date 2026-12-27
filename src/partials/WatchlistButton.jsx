import { useDispatch, useSelector } from "react-redux";
import {
  selectIsSaved,
  toggleWatchlist,
} from "../store/reducers/WatchlistSlice";

const WatchlistButton = ({ item, mediaType, showLabel, className = "" }) => {
  const dispatch = useDispatch();
  // Only what a card needs, so the saved list stays small.
  const entry = {
    id: item.id,
    media_type: mediaType,
    title: item.title || item.name || item.original_title || item.original_name,
    poster_path: item.poster_path,
    backdrop_path: item.backdrop_path,
    vote_average: item.vote_average,
  };
  const saved = useSelector(selectIsSaved(entry));
  const label = saved ? "Remove from watchlist" : "Add to watchlist";

  return (
    <button
      type="button"
      title={label}
      aria-label={`${label}: ${entry.title}`}
      onClick={() => dispatch(toggleWatchlist(entry))}
      className={className}
    >
      <i
        className={`text-xl ${
          saved ? "ri-bookmark-fill text-yellow-500" : "ri-bookmark-line"
        }`}
      ></i>
      {showLabel && (
        <span className="ml-2">{saved ? "In Watchlist" : "Watchlist"}</span>
      )}
    </button>
  );
};

export default WatchlistButton;

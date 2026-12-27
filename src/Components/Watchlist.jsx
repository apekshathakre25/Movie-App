import { useState } from "react";
import { useSelector } from "react-redux";
import DropDown from "../partials/DropDown";
import ListPage from "../partials/ListPage";

const Watchlist = () => {
  document.title = "MOVIE-APP | WATCHLIST";
  const [type, setType] = useState("all");
  const saved = useSelector((state) => state.watchlist.items);
  const items =
    type === "all" ? saved : saved.filter((item) => item.media_type === type);

  return (
    <ListPage
      title={`Watchlist (${saved.length})`}
      list={{ items, hasMore: false, error: null }}
      emptyMessage={
        saved.length === 0
          ? "Your watchlist is empty. Tap the bookmark on any movie or show to save it here."
          : "Nothing of this type in your watchlist yet."
      }
    >
      <DropDown
        title="Type"
        value={type}
        options={["all", "movie", "tv"]}
        func={setType}
      />
    </ListPage>
  );
};

export default Watchlist;

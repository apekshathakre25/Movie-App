import { useState } from "react";
import usePagedList from "../Utils/usePagedList";
import DropDown from "../partials/DropDown";
import ListPage from "../partials/ListPage";

const Trending = () => {
  const [category, setCategory] = useState("all");
  const [duration, setDuration] = useState("day");
  const list = usePagedList(`/trending/${category}/${duration}`);
  document.title = `MOVIE-APP | TRENDING ${category.toUpperCase()}`;

  return (
    <ListPage title="Trending" list={list} mediaType={category}>
      <DropDown
        title="Category"
        value={category}
        options={["movie", "tv", "all"]}
        func={setCategory}
      />
      <DropDown
        title="Duration"
        value={duration}
        options={["week", "day"]}
        func={setDuration}
      />
    </ListPage>
  );
};

export default Trending;

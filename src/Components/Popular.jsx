import { useState } from "react";
import usePagedList from "../Utils/usePagedList";
import DropDown from "../partials/DropDown";
import ListPage from "../partials/ListPage";

const Popular = () => {
  const [category, setCategory] = useState("movie");
  const list = usePagedList(`/${category}/popular`);
  document.title = `MOVIE-APP | POPULAR ${category.toUpperCase()}`;

  return (
    <ListPage title="Popular" list={list} mediaType={category}>
      <DropDown
        title="Category"
        value={category}
        options={["movie", "tv"]}
        func={setCategory}
      />
    </ListPage>
  );
};

export default Popular;

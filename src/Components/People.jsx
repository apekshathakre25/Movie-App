import usePagedList from "../Utils/usePagedList";
import ListPage from "../partials/ListPage";

const People = () => {
  const list = usePagedList("/person/popular");
  document.title = "MOVIE-APP | PEOPLE POPULAR";

  return (
    <ListPage title="Peoples" list={list} mediaType="person" />
  );
};

export default People;

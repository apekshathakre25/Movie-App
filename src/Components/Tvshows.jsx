import FilteredList from "../partials/FilteredList";

const Tvshows = () => (
  <FilteredList
    title="TV Shows"
    mediaType="tv"
    categories={["on_the_air", "popular", "top_rated", "airing_today"]}
    defaultCategory="airing_today"
  />
);

export default Tvshows;

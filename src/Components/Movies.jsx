import FilteredList from "../partials/FilteredList";

const Movies = () => (
  <FilteredList
    title="Movies"
    mediaType="movie"
    categories={["popular", "top_rated", "upcoming", "now_playing"]}
    defaultCategory="now_playing"
  />
);

export default Movies;

import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "./reducers/MovieSlice";
import tvReducer from "./reducers/TvSlice";
import peopleReducer from "./reducers/PeopleSlice";
import watchlistReducer, { persistWatchlist } from "./reducers/WatchlistSlice";

const store = configureStore({
  reducer: {
    movie: movieReducer,
    tv: tvReducer,
    people: peopleReducer,
    watchlist: watchlistReducer,
  },
});

persistWatchlist(store);

export default store;

import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "movie-app-watchlist";

const read = (text) => {
  try {
    const items = JSON.parse(text);
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
};

const readSaved = () => {
  try {
    return read(localStorage.getItem(STORAGE_KEY));
  } catch {
    return []; // Storage is blocked, for example by browser privacy settings.
  }
};

const isSame = (a, b) => a.id === b.id && a.media_type === b.media_type;

export const watchlistSlice = createSlice({
  name: "watchlist",
  initialState: () => ({ items: readSaved() }),
  reducers: {
    toggleWatchlist: (state, action) => {
      const item = action.payload;
      if (state.items.some((saved) => isSame(saved, item))) {
        state.items = state.items.filter((saved) => !isSame(saved, item));
      } else {
        state.items.unshift(item);
      }
    },
    setWatchlist: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const { toggleWatchlist, setWatchlist } = watchlistSlice.actions;

export const selectIsSaved = (item) => (state) =>
  state.watchlist.items.some((saved) => isSame(saved, item));

// Saves every change in the browser and picks up changes from other tabs.
export const persistWatchlist = (store) => {
  let last = store.getState().watchlist.items;

  store.subscribe(() => {
    const { items } = store.getState().watchlist;
    if (items === last) return;
    last = items;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Could not save the watchlist:", error);
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      last = read(event.newValue);
      store.dispatch(setWatchlist(last));
    }
  });
};

export default watchlistSlice.reducer;

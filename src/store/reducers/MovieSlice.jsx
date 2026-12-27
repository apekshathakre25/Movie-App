import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  info: null,
  error: null,
};

export const movieSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    loadMovie: (state, action) => {
      state.info = action.payload;
    },
    removeMovie: (state) => {
      state.info = null;
      state.error = null;
    },
    failMovie: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { loadMovie, removeMovie, failMovie } = movieSlice.actions;

export default movieSlice.reducer;

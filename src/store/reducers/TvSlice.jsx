import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  info: null,
  error: null,
};

export const tvSlice = createSlice({
  name: "tv",
  initialState,
  reducers: {
    loadTv: (state, action) => {
      state.info = action.payload;
    },
    removeTv: (state) => {
      state.info = null;
      state.error = null;
    },
    failTv: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { loadTv, removeTv, failTv } = tvSlice.actions;

export default tvSlice.reducer;

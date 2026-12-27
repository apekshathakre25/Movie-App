import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  info: null,
  error: null,
};

export const peopleSlice = createSlice({
  name: "people",
  initialState,
  reducers: {
    loadPeople: (state, action) => {
      state.info = action.payload;
    },
    removePeople: (state) => {
      state.info = null;
      state.error = null;
    },
    failPeople: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { loadPeople, removePeople, failPeople } = peopleSlice.actions;

export default peopleSlice.reducer;

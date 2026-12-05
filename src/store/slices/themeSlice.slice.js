// libs
import { createSlice } from "@reduxjs/toolkit";

// TODO: theme

const themeSlice = createSlice({
  name: "themeSlice",
  initialState: {
    theme: JSON.parse("") ?? "default",
  },
  reducers: {
    setTheme(state, { payload }) {
      state.theme = payload;
    },
  },
});

export default themeSlice.reducer;
export const { setTheme } = themeSlice.actions;

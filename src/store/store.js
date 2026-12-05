// libs
import { configureStore } from "@reduxjs/toolkit";

// slices
import settingsSlice from "./slices/settingsSlice.slice.js";
import versionSlice from "./slices/versionSlice.slice.js";
import themeSlice from "./slices/themeSlice.slice.js";

const store = configureStore({
  reducer: {
    settingsSlice,
    versionSlice,
    themeSlice,
  },
});

export default store;

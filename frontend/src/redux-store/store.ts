import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./store-slice/ThemeSlice.ts";
export const store = configureStore({
  reducer: {
    changeMode: themeReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;

import { createSlice } from "@reduxjs/toolkit";
import type { mode } from "../../interfaces/mode";

const initialState: mode = {
  theme: localStorage.getItem("theme") || "light",
};
export const themeSlice = createSlice({
  name: "changeMode",
  initialState,
  reducers: {
    lightMode: (state) => {
      state.theme = "light";
    },
    darkMode: (state) => {
      state.theme = "dark";
    },
  },
});
export const { lightMode, darkMode } = themeSlice.actions;
export default themeSlice.reducer;

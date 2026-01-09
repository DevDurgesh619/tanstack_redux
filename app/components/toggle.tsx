"use client";

import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../reduxSlice/themeSlice";
import { RootState } from "../redux/store";

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const mode = useSelector((state: RootState) => state.theme.mode);

  return (
    <button className=" dark:text-white" onClick={() => dispatch(toggleTheme())}>
      {mode === "dark" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}

import { configureStore } from "@reduxjs/toolkit";
import { todoReducer } from "../reduxSlice/todoSlice";
import { themeReducer } from "../reduxSlice/themeSlice";
export const store = configureStore({
    reducer:{
        todo:todoReducer,
        theme:themeReducer
    }
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
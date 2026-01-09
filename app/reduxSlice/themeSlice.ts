import { createSlice } from "@reduxjs/toolkit";
type THEME ={
    mode:"dark" | "light",
}
const initialThemeState:THEME ={
    mode:"light"
}
const themeSlice = createSlice({
    name:"theme",
    initialState:initialThemeState,
    reducers:{
        toggleTheme(state) {
        state.mode = state.mode === "light" ? "dark" : "light";
        localStorage.setItem("theme",state.mode)
        },
         setTheme(state,action) {
            state.mode = action.payload
            localStorage.setItem("theme",state.mode)
        },
    }
})
export const {toggleTheme,setTheme}  = themeSlice.actions
export const themeReducer = themeSlice.reducer;
export default themeSlice.reducer
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { useEffect } from "react";
import { setTheme } from "../reduxSlice/themeSlice";

export function ThemeProvider({children,}:{
    children:React.ReactNode;
}){
  const dispatch = useDispatch()
    const mode =useSelector((state:RootState)=>state.theme.mode);
    useEffect(()=>{
      const localTheme = localStorage.getItem("theme")
      dispatch(setTheme(localTheme))
    },[dispatch])
    
   useEffect(() => {
  const html = document.documentElement;

  if (mode === "dark") {
    html.classList.add("dark");
    html.classList.remove("light");
  } else {
    html.classList.add("light");
    html.classList.remove("dark");
  }
  console.log(mode)
}, [mode]);

    return <>{children}</>
}
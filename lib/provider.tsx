// app/providers.tsx
"use client"

import { ThemeProvider } from "@/app/components/theme-provider"
import { store } from "@/app/redux/store"
import { Provider } from "react-redux"

export function Providers({ children }:{children:any}) {
  return <Provider store={store}><ThemeProvider>{children}</ThemeProvider></Provider>
}

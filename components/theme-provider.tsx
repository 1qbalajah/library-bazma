"use client"
import { useEffect } from "react"
import type React from "react"

import { ThemeProvider as NextThemesProvider, type ThemeProviderProps, useTheme as useNextTheme } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem {...props}>
      <ThemeInitializer>{children}</ThemeInitializer>
    </NextThemesProvider>
  )
}

function ThemeInitializer({ children }: { children: React.ReactNode }) {
  const { theme, systemTheme } = useNextTheme()

  useEffect(() => {
    const html = document.documentElement
    const currentTheme = theme === "system" ? systemTheme : theme

    if (currentTheme === "dark") {
      html.classList.add("dark")
    } else {
      html.classList.remove("dark")
    }
  }, [theme, systemTheme])

  return children
}

export const useTheme = useNextTheme

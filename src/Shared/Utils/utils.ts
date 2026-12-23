import { clsx, type ClassValue } from "clsx"
import { formatHex, parse } from "culori"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/* fonction de gestion des couleurs du thème */

export function disableTransitionsTemporarily() {
  const style = document.createElement("style")
  style.appendChild(
    document.createTextNode(
      "*,*::before,*::after{-webkit-transition:none!important;transition:none!important}"
    )
  )
  document.head.appendChild(style)

  return () => {
    window.getComputedStyle(document.body)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        style.remove()
      })
    })
  }
}

/* fonction de conversion en hexadécimal des couleurs okhsv et rgb, ainsi que les configurations chart color */
export function toHex(color: string) {
  try {
    const parsed = parse(color)
    return parsed ? formatHex(parsed).toUpperCase() : "#000000"
  } catch {
    return "#000000"
  }
}

export function capitalize(word: string): string {
  if (!word) return ""
  return word[0].toUpperCase() + word.slice(1)
}

import type { ApiFont } from "../Types/ApiType"

const key = "AIzaSyDi26XksU-0HS8VIEUvkQfNfpQFBzyu-40"
const fetchGoogleFonts = async () => {
  const response = await fetch(
    `https://www.googleapis.com/webfonts/v1/webfonts?key=${key}`
  )

  const json = await response.json()
  if (!response.ok) {
    throw new Error("Failed to fetch Google Fonts")
  }
  return json
}

export const LoadFonts = (await fetchGoogleFonts().then(
  (data) => data.items
)) as Promise<ApiFont[]>

import type { Dispatch, SetStateAction } from "react"

interface TypeFontSearch {
  fontselected: string
  setFontSelected: Dispatch<SetStateAction<string>>
}

export type { TypeFontSearch }

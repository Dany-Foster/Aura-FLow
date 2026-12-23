interface ApiFont {
  family: string
  category: string
  files: Record<string, string>
  kind: string
  lastModified: string
  subsets: string[]
  variants: string[]
  version: string
}

export type { ApiFont }

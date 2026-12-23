import { Check } from "lucide-react"

export const FontCard = ({
  title,
  categories,
  onChange,
  selection,
}: {
  title: string
  categories: string
  onChange: (title: string) => void
  selection?: string
}) => {
  return (
    <div
      className="relative flex w-full cursor-pointer flex-col gap-1 rounded-md px-4 py-2 hover:bg-muted"
      onClick={() => onChange(title)}
    >
      <h1 className="text-md font-semibold">{title}</h1>
      <p className="text-xs text-muted-foreground">{categories}</p>
      {selection === title && (
        <div className="absolute top-2 right-2">
          <Check className="size-4" />
        </div>
      )}
    </div>
  )
}

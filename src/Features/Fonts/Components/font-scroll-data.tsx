import EmptyCustom from "@/Shared/components/empty-custom"
import { Input } from "@/Shared/components/input"
import { ScrollArea } from "@/Shared/components/scroll-area"
import { Spinner } from "@/Shared/components/spinner"
import useTimeout from "@/Shared/Hooks/useTimeout"
import { useQuery } from "@tanstack/react-query"
import { Bug, Search } from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { LoadFonts } from "../Services/fetch-google-font.service"
import type { ApiFont } from "../Types/ApiType"
import type { TypeFontSearch } from "../Types/SelectionTypeFont"
import { FontCard } from "./font-card"
import LoadFont from "./load-font"

export default function FontScrollData({
  fontselected,
  setFontSelected,
}: TypeFontSearch) {
  const lastRef = useRef<HTMLDivElement | null>(null)
  const [pagination, setPagination] = useState(10)
  const [visible, setVisible] = useState(false)
  const [value, setValue] = useState<string>("")

  const {
    data: fonts = [],
    isPending,
    isError,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["fonts"],
    queryFn: () => LoadFonts,
  })

  console.log(error)

  useEffect(() => {
    const element = lastRef.current

    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && pagination <= fonts.length) {
          setVisible(entry.isIntersecting)
        }
      },
      {
        threshold: 0.5,
      }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [pagination, fonts])

  useEffect(() => {
    const font = fonts.find((items) => items.family === fontselected)
    if (!font) return
  }, [fonts, fontselected])

  useTimeout(() => {
    if (visible && pagination <= fonts.length) {
      setPagination((prev) => prev + 10)
    }
  }, 2000)

  const filteredFonts = useMemo(() => {
    if (!fonts) return []
    return fonts
      ?.filter((font) =>
        font.family.toLowerCase().includes(value.toLowerCase())
      )
      .slice(0, pagination)
  }, [fonts, value, pagination])

  return (
    <>
      <div className="flex items-center justify-between gap-1 px-4 py-1">
        <div className="flex items-center justify-start">
          <Search className="size-4 text-accent-foreground" />
          <Input
            placeholder="Rechercher une police..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="border-none focus-visible:border-none focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </div>
      </div>

      <div className="border-t border-border p-0" />
      <ScrollArea className="h-60 w-full p-2">
        <div className="flex w-full flex-col items-center justify-center gap-2 pr-2">
          {(isError && error) || isPending ? (
            <EmptyCustom
              text={error?.message}
              icon={Bug}
              className="flex h-full w-full items-center justify-center"
            />
          ) : (
            Object(filteredFonts).map((font: ApiFont, index: number) => (
              <FontCard
                key={index}
                title={font.family}
                categories={font.category}
                onChange={setFontSelected}
                selection={fontselected}
              />
            ))
          )}
          {isLoading && <LoadFont />}
          <div ref={lastRef} className="h-1 w-full"></div>
          {visible && value.length === 0 && pagination <= fonts.length && (
            <div className="flex w-full items-center gap-2 px-4">
              <Spinner />
              <span className="text-sm leading-tight font-semibold tracking-wide">
                Chargement de fonts....
              </span>
            </div>
          )}
        </div>
      </ScrollArea>
    </>
  )
}

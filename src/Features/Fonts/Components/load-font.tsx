import { Skeleton } from "@/Shared/components/skeleton"

export default function LoadFont() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
      {Array.from({ length: 4 }, (_, index) => (
        <FontSkeletonCard key={index} />
      ))}
    </div>
  )
}

function FontSkeletonCard() {
  return (
    <div className="h- w-full space-y-2 p-1">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  )
}

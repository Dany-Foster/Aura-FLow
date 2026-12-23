export default function LoadingData({ Titre }: { Titre: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <h3 className="text-lg font-semibold">{Titre}</h3>
    </div>
  )
}

import CardTabComponent from "@/components/Custom/card-tableau-bord"

export default function GroupTableauBord() {
  return (
    <div className="col-span-3 row-span-2 hidden w-full lg:block">
      <div className="grid-cols grid gap-4 lg:grid-cols-2">
        <CardTabComponent
          title="Articles disponibles"
          value="25.000"
          comparaison="+ 20.5%"
        />
        <CardTabComponent
          title="Clients actifs"
          value="5.000"
          comparaison="+ 2.5%"
        />
        <CardTabComponent
          title="Commande en cours"
          value="4.892"
          comparaison="+ 5%"
        />
        <CardTabComponent title="Alerte stock" value="50" comparaison="+ 5%" />
      </div>
    </div>
  )
}

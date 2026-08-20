import { Catalog } from "@/components/Catalog";
import { getMonths, getRegions, getTrains } from "@/lib/trains";

export default function HomePage() {
  const trains = getTrains();

  return (
    <div className="container">
      <Catalog trains={trains} regions={getRegions()} months={getMonths()} />
    </div>
  );
}

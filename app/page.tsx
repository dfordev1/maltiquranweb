import { getQuranLayers } from "@/lib/quran-layers";
import { HomeReader } from "@/components/site";

export default function Page() {
  return <HomeReader layers={getQuranLayers("1")} />;
}

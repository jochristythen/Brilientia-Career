import { getWallOfAppreciation } from "@/lib/data";
import WallGrid from "./WallGrid";

export default async function WallOfAppreciationPage() {
  const entries = await getWallOfAppreciation();
  return <WallGrid entries={entries} />;
}

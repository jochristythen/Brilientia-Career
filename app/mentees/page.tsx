import { getMentees } from "@/lib/data";
import MenteesTable from "./MenteesTable";

export default async function MenteesPage() {
  const mentees = await getMentees();
  return <MenteesTable mentees={mentees} />;
}

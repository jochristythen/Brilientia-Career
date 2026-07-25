import { getMentors } from "@/lib/data";
import PeopleList from "./PeopleList";

export default async function PeoplePage() {
  const people = await getMentors();
  return <PeopleList people={people} />;
}

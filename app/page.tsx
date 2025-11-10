
import Join from "@/components/Join/Join";
import { getUser } from "../lib/api/getUser";

export default async function Page() {
  const user = await getUser();
  const isAuthenticated = !!user;

  return (
    <main>
      <Join isAuthenticated={isAuthenticated} />
    </main>
  );
}



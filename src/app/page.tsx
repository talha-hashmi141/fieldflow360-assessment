import { fetchUsersFromApi } from "@/features/users/services/usersApi";
import Dashboard from "@/features/users/components/Dashboard";

export default async function HomePage() {
  const users = await fetchUsersFromApi();

  return <Dashboard users={users} />;
}

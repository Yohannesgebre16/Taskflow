import { syncusers } from "../../lib/sync-users";

export default async function Dashboard() {
  await syncusers();
  return (
    <div>
      <h2>Hello this is dashboard</h2>
    </div>
  );
}

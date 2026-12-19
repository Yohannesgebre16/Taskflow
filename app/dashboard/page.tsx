import { syncusers } from "../../lib/sync-users";
import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
export default async function Dashboard() {
  await syncusers();
  // get the current user from clerks
  const clerkuser = await currentUser();
  if (!clerkuser) {
    return <p>Please login</p>;
  }

  const user = await prisma.user.findUnique({
    where: {
      clerkId: clerkuser.id,
    },
  });

  if (!user) {
    return <p>User not found</p>;
  }

  const workspaces = await prisma.workspace.findMany({
    where: {
      userId: user.id,
    },
  });
  return (
    <div>
      <h2>
        {workspaces.map((workspace) => (
          <li key={workspace.id}>{workspace.name}</li>
        ))}
      </h2>
    </div>
  );
}

import { syncusers } from "../../lib/sync-users";
import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function Dashboard() {
  await syncusers();

  const clerkUser = await currentUser();

  if (!clerkUser) {
    return <div className="p-6">Please log in</div>;
  }

  const user = await prisma.user.findUnique({
    where: {
      clerkId: clerkUser.id,
    },
  });

  if (!user) {
    return <div className="p-6">User not found</div>;
  }

  const workspaces = await prisma.workspace.findMany({
    where: {
      userId: user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Your Workspaces</h1>

        <Button asChild>
          <Link href="/dashboard/workspaces/new">Create Workspace</Link>
        </Button>
      </div>

      {workspaces.length === 0 ? (
        <div className="text-center py-20 border rounded-lg bg-muted/30">
          <p className="text-muted-foreground mb-4">
            You don’t have any workspaces yet.
          </p>
          <Button asChild>
            <Link href="/dashboard/workspaces/new">
              Create your first workspace
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workspaces.map((workspace) => (
            <Card
              key={workspace.id}
              className="hover:shadow-md transition-shadow"
            >
              <CardHeader>
               <Link href={`/dashboard/workspaces/${workspace.id}`}> <CardTitle className="text-xl">{workspace.name}</CardTitle></Link>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  {workspace.description || "No description"}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

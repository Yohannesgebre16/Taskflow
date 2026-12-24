import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function WorkspaceDetail({
  params,
}: {
  params: Promise<{ workspaceId: string }>;
}) {
  const clerkUser = await currentUser();
  if (!clerkUser) {
    return <div className="text-bold text-center">Please login</div>;
  }

  const user = await prisma.user.findUnique({
    where: {
      clerkId: clerkUser.id,
    },
  });

  if (!user) {
    return <div>User not found</div>;
  }

  const { workspaceId } = await params;
  const id = Number(workspaceId);

  if (!Number.isSafeInteger(id) || id < 1) {
    notFound();
  }

  const workspace = await prisma.workspace.findFirst({
    where: {
      id,
      userId: user.id,
    },
  });

  if (!workspace) {
    notFound();
  }

  return (
    <div>
      <div>
        <h1>{workspace.name}</h1>
        <h2>{workspace.description || "No description"}</h2>
      </div>
      {/*Then ido like show the list of the task that belongs to that specfic workspace*/}

      {/*after that i am gonna create a button inorder to create new task*/}
      <Button>
        <Link href="/dashboard/workspaces/new">Create new task</Link>
      </Button>
    </div>
  );
}

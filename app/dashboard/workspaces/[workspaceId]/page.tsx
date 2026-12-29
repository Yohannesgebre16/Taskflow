import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CreateTaskForm } from "@/components/CreateTaskForm";
import { DeleteTask } from "@/components/DeleteTask";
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

  const tasks = await prisma.task.findMany({
    where: {
      workspaceId: workspace.id,
    },
    orderBy: {
      createdAt: "desc",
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
      <section>
        <h3>Tasks</h3>
        {tasks.length === 0 ? (
          <p>No tasks yet</p>
        ) : (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li key={task.id} className="border p-3 rounded">
                <div>{task.title}</div>
                {task.description && (
                  <p className="text-sm">{task.description}</p>
                )}
                <div className="text-xs opacity-75">
                  {task.status} {task.priority}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <CreateTaskForm workspaceId={workspace.id} />
      <DeleteTask workspaceId={workspace.id} tasksId={tasks.id} />
    </div>
  );
}

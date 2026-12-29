import { deleteTask } from "@/app/dashboard/workspaces/actions/task";
import { Button } from "@/components/ui/button";

type Props = {
  taskId: number;
  workspaceId: number;
};

export function DeleteTaskButton({ taskId, workspaceId }: Props) {
  return (
    <form
      action={async () => {
        "use server";
        await deleteTask(taskId, workspaceId);
      }}
    >
      <Button type="submit" variant="destructive" size="sm">
        Delete
      </Button>
    </form>
  );
}

import { prisma } from "@/lib/prisma"
import { currentUser } from "@/clerk/nextjs/server"
export default async function WorkspaceDetail({params}:{
  params: Promise<{workspaceId?: string}>
}) {
  const clerkUser = await currentUser()
  if(!clerkUser){
    return <div className="text-bold text-center">Please login</div>
  }

  const user = await prisma.user.findUnique({
    where:{
      clerkId: clerkUser.id
    }
  })

  if(!user){
    return <div>User not found</div>
  }

  return (
    <div>
      {/*show the Workspace name and description*/}

      {/*Then ido like show the list of the task that belongs to the workspace*/}
      {/*after that i am gonna create a button inorder to create new task*/}
    </div>
  );
}

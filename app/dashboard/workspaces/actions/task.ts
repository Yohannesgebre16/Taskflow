'use server'

import { prisma } from "@/lib/prisma"
import { currentUser } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"


export default async function createTask(formData:FormData){
    const clerkuser = await currentUser()
    if(!clerkuser) redirect("/sign-in")
    const name = String (formData.get("name") ?? '').trim()
    const description = String(formData.get("description")?? '').trim() 
    const priority = String(formData.get("priority") ?? 'MEDIUM' ) || "MEDIUM"
    const status = String (formData.get("status") ?? 'TODO' ).trim() || "TODO"
    const workspaceIdraw = String (formData.get("workspaceId")?? '').trim()
    const workspaceId = Number(workspaceIdraw)
    if(!name || !priority || !status){
        throw new Error("Please fill all the fields properly!!!")
    }

    const user = await prisma.user.findUnique({
        where:{
            clerkId: clerkuser.id
        }
    })

    if(!user){
        throw new Error("User not found please login")
    }

    const workspace = await prisma.workspace.findFirst({
        where:{
            id: workspaceId,
            userId: user.id
        }
    })
    if(!workspace){
        throw new Error("workspace not found or doesnot belong to you")
    }

    await prisma.task.create({
        data:{
            title: name.trim(),
            description:description || null,
            priority: priority as any , 
            status: status as any,
            workspaceId: workspace.id,
            userId: user.id,

        },
    })
    revalidatePath(`/workspaces/${workspace.id}`)
    redirect(`/workspace/${workspace.id}`)

}

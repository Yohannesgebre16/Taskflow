'use server'

import { prisma } from "@/lib/prisma"
import { currentUser } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"


export async function createTask(formData:FormData){
    const clerkuser = await currentUser()
    if(!clerkuser) redirect("/sign-in")
    const title = String (formData.get("title") ?? '').trim()
    const description = String(formData.get("description")?? '').trim() 
    const priority = String(formData.get("priority") ?? 'MEDIUM' ) 
    const status = String (formData.get("status") ?? 'TODO' ).trim() 
    const workspaceId = Number(formData.get('workspaceId'))
    if(!title || !workspaceId){
        throw new Error("Title and workspaceId required!!!")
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
            title,
            description:description || null,
            priority: priority as any , 
            status: status as any,
            workspaceId: workspace.id,
            userId: user.id,

        },
    })
    revalidatePath(`/dashboard/workspaces/${workspace.id}`)
    redirect(`/dashboard/workspaces/${workspace.id}`)

}

export async function updateTask(formData:FormData){
    const clerkUser = await currentUser()
    if(!clerkUser){
        throw new Error("Unauthorized")
    }
    const taskId = Number(formData.get("taskId"))
    const workspaceId = Number(formData.get("workspaceId"))
    const title = String (formData.get("title") ?? '').trim()
    const description = String (formData.get("description") ?? '').trim()
    const status = String (formData.get("status") ?? "TODO")
    const priority = String (formData.get("priority") ?? "MEDIUM")
    if(!taskId || !workspaceId || !title){
        throw new Error("All fields are required please fill it properly")
    }
    const user = await prisma.user.findUnique({
        where:{
            clerkId: clerkUser.id
        }
    })

    if(!user){
        throw new Error("User not found")
    }

    const task = await prisma.task.findFirst({
        where:{
            id: taskId,
            userId: user.id,
            workspaceId: workspaceId,
        }
    })

    if(!task){
        throw new Error("Task not foundor you donot have permisssion")
    }
    await prisma.task.update({
        where:{id: taskId},
        data:{
            title,
            description: description || null , 
            status: status as any, 
            priority : priority as any, 
        }
    })
    revalidatePath(`/dashboard/workspaces/${workspaceId}`)
    redirect(`/dashboard/workspaces/${workspaceId}`)
}


export async function deleteTask (taskId: number , workspaceId: number){
    const clerkUser = await currentUser()
    if(!clerkUser){
        throw new Error("Unauthorized")
    }
    const user = await prisma.user.findUnique({
        where:{
            clerkId: clerkUser.id
        }
    })

    if(!user){
        throw new Error("User not found")
    }
    const task = await prisma.task.findFirst({
        where:{
            id: taskId,
            userId: user.id,
            workspaceId: workspaceId
        }
    })
    if(!task){
        throw new Error("Task not found or you donot have the permission")
    }

    await prisma.task.delete({
        where:{
            id: taskId,
        }
    })
    revalidatePath(`/dashboard/workspaces/${workspaceId}`)
}
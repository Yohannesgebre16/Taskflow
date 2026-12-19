'use server'

import { prisma } from "@/lib/prisma"
import { currentUser } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
export async function createWorkspace(formData:FormData){
    const name = formData.get("name") as string 
    const description =  formData.get("description") as string 
    
    if(!name){
        throw new Error("workspace name is required")
    }
    const clerkuser = await currentUser()
    if(!clerkuser){
        throw new Error("you must be logged in first")
    }

    const user = await prisma.user.findUnique({
        where:{
            clerkId: clerkuser.id,
        },
    })
    if(!user){
        throw new Error("User not found in database")
    }


    await prisma.workspace.create({
        data:{
            name,
            description:description ||  null,
            userId: user.id
        }
    })
    revalidatePath('/dashboard')
    redirect('/dashboard')
}
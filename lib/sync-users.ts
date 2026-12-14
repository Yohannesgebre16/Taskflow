import { currentUser } from "@clerk/nextjs/server"
import { prisma } from "./prisma"

export async function syncusers() {
    const clerkuser = await currentUser()
    if(!clerkuser) return null 

    const email = clerkuser.emailAddresses[0]?.emailAddress
    if(!email) return null


    return prisma.user.upsert({
        where:{clerkId: clerkuser.id},
        update:{
            email,
        },
        create:{
            clerkId: clerkuser.id,
            email,
        }
    })
}
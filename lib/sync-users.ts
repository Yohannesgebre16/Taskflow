import { currentUsers } from "@clerk/nextjs/server"
import { prisma } from "./prisma"

export async function syncusers() {
    const clerkusers = await currentUsers()
    if(!clerkusers) return null 

    const email = clerkusers.emailAddresses[0]?.emailAddress
    if(!email) return null


    return prisma.user.upsert({
        where:{clerkId: clerkusers.id},
        update:{
            email,
        },
        create:{
            clerkId: clerksusers.id,
            email,
        }
    })
}
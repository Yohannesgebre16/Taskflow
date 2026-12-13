import { PrismaClient } from "../src/generated/prisma/client"
import {PrismaNeon} from "@prisma/adapter-neon"
import dotenv from "dotenv"

dotenv.config()
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient (){
    const connectionString = process.env.DATABASE_URL
    if(!connectionString){
        throw new Error("The database not set")
    }
    const adapter = new PrismaNeon({connectionString})
    return new PrismaClient({adapter})

}
export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if(!process.env.NODE_ENV !== "production"){
    globalForPrisma.prisma = prisma
}

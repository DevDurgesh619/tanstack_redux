import { prisma } from "@/lib/prisma"
import { SignJWT } from "jose"
import { NextRequest, NextResponse } from "next/server"
import { createSecretKey } from "crypto"
import { cookies } from "next/headers"
import { secretKey } from "@/lib/secret"
export async function POST(req:Request){
    try{
        const {email}= await req.json()
        const userExist = await prisma.user.findUnique({
            where:{email}
        })
        if(!userExist){
            return NextResponse.json({message:"user not exist"},{status:404})
        }
        const token = await new SignJWT({id:userExist.id,role:userExist.role})
            .setProtectedHeader({ alg: "HS256" })        // algorithm
            .setIssuedAt()
            .setIssuer("xray-auth-service")              // issuer
            .setAudience("xray-users")                   // audience
            .setExpirationTime("1d")                     // expires in 1 day
            .sign(secretKey)
        const cookieStore = await cookies()
        cookieStore.set("token",token)
        return NextResponse.json({message:"token generated",token,userExist},{status:200})
    }
    catch(e){
        console.error("This is the error :",e)
        return NextResponse.json({success:false,message:"user not exist"},{status:404})

    }
}
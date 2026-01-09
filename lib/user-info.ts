import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { secretKey } from "./secret";
import { prisma } from "./prisma";

export async function getUser(){
    try{
         const token =  (await cookies()).get("token")?.value;
        if(!token || typeof token !=="string"){
            return
        }
        const {payload} = await jwtVerify(token,secretKey);
        const user = await prisma.user.findUnique({
            where:{id:Number(payload.id)}
        })
        return user
    }
    catch(e){
        console.error("This is the error :",e)
        return 
    }
}
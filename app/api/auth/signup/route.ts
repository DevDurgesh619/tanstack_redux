import { prisma } from "@/lib/prisma";
import { SignupSchema } from "@/lib/zod";
import { NextResponse } from "next/server";

export async function POST(req:Request){
    try{
        const {Safedata}= await req.json();
        const result = SignupSchema.safeParse(Safedata)
        if(!result.success){
            return Response.json(
            { errors: result.error.flatten().fieldErrors,message:"validation faild" },
            { status: 400 }
         )
        }
        const email = result.data?.email
        const adminKey = result.data?.adminKey
        const password= result.data?.password
        const name = result.data?.name
        const exestingUser = await prisma.user.findUnique({
            where:{email}
        })
        if(exestingUser){
            return NextResponse.json({message:"user already exist"},{status:500})
        }
        if(process.env.ADMIN_KEY===adminKey){
            const admin = await prisma.user.create({
            data:{email,name,password,role:"ADMIN"}
        })
        return NextResponse.json({success:true,message:"user created",admin},{status:200})
        }
        const user = await prisma.user.create({
            data:{email,name,password}
        })
        return NextResponse.json({success:true,message:"user created",user},{status:200})
    }
    catch(e){
        console.error("This is the error :",e)
        NextResponse.json({message:"failed to create acount"},{status:400})
    }
}
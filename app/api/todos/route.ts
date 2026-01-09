import { prisma } from "@/lib/prisma";
import { TodoSchema } from "@/lib/zod";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";

export async  function  POST(req:Request){
try {
    const safeData = await req.json();
    const result = TodoSchema.safeParse(safeData);
    if(!result.success){
        console.log(result.error.message)
        return NextResponse.json({
            status:400,
            error:result.error.message
        })
    }
    const data = result.data
    console.log("data",data)
    const todo = await prisma.task.create({
        data:{
            userId:data.userId,
            title:data.title,
            description:data.description,
            status:data.status
        }
    })
    return NextResponse.json({success:true,message:"todo created succesfully",todo})
}
catch(e){
    console.error("This is the error :",e)
    return NextResponse.json({message:"todo not created",success:false})
}
}
export async  function  PATCH(req:Request){
try {
    const form = await req.json();
    const todo = await prisma.task.update({
        where:{id:form.id},
        data:{status:form.status}
    })
    return NextResponse.json({success:true,message:"todo created succesfully",todo})
}
catch(e){
    console.error("This is the error :",e)
    return NextResponse.json({message:"todo not created",success:false})
}
}

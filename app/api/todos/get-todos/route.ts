import { prisma } from "@/lib/prisma"
import { STATUS } from "@prisma/client"
import { NextResponse } from "next/server"
import { string } from "zod"

export async function GET(req:Request) {
    
    try{
        const { searchParams } = new URL(req.url)
        const userId = Number(searchParams.get("userId"))
        const page = Number(searchParams.get("page"))
        const size = Number(searchParams.get("size"))
        const status = (searchParams.get("status")) as STATUS
        const skip = (page-1)*size 
        const where: any = {};

        if (status) where.status = status;
        if (userId) where.userId = userId;
        const [todos, total] = await Promise.all([
            prisma.task.findMany({
            where,
            orderBy: { id: "desc" },
            skip,
            take: size,
            }),
            prisma.task.count({ where:{userId} }),
        ]);

        return NextResponse.json({
            todos,
            pagination:{
                page,
                size,
                total,
                totalPages:Math.ceil(total/size)
            }
        })
    }
    catch(e){
        console.error("This is the error: ",e)
        return NextResponse.json({message:"todos not found"})
    }
}
export async function PATCH(req:Request) {
    
    try{
        const data = await req.json()
        const todo = await prisma.task.update({
            where:{id:data.todoId},
            data:{title:data.title,description:data.des}
        })
        return NextResponse.json({todo})
    }
    catch(e){
        console.error("This is the error: ",e)
        return NextResponse.json({message:"todos not found"})
    }
}
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function DELETE(req:Request) {
    
    try{
        const Id = await req.json()
        const todos = await prisma.task.delete({
            where:{id:Id}
        })
        return NextResponse.json({success:true})
    }
    catch(e){
        console.error("This is the error: ",e)
        return NextResponse.json({message:"todos not found"})
    }
}
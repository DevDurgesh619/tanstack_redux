import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req:Request){

    try{
        const cookieStore = await cookies();
        cookieStore.delete("token");
        return NextResponse.json({message:'logout completted'})
    }
    catch(e){
        console.error("This is the error :",e)
        return NextResponse.json({message:'logout failed'})
    }
}
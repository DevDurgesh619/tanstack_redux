"use client"

import { useRouter } from "next/navigation";

export default function Button(){
    const router = useRouter()
    async function handleClick(){
        const res = await fetch("/api/auth/logout",{
            method:"POST"
        })
        if(res.ok){
            router.push('/signin');
        }else{
            alert("sfsdf")
        }
        
    }
    return(
        <div>
             <button className=" dark:bg-red-500 text-lg text-black rounded-xl border font-bold hover:bg-amber-50" 
            onClick={handleClick}>
            Logout
            </button>
        </div>
       
    )
}
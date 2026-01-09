"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Signin(){
     const [email,setEmail] = useState("")
     const router = useRouter();
    async function handleSumbit(){
        //request to svr
        const res = await fetch("/api/auth/signin",{
            method:"POST",
            headers:{"Content-Type":"Application-json"},
            body:JSON.stringify({
                email
            })
        })
        const data = await res.json()
        if(res.ok && data.userExist.role==="USER"){
            router.push("/dashboard")
        }else if(res.ok && data.userExist.role ==="ADMIN"){
             router.push("/admin-dashboard")
        }
    }
    return(
        <div className=" flex justify-center items-center">
            <div className="  h-48 w-48 border flex flex-col justify-center items-center rounded-xl ">
                    
                     <h1 className="text-gray-700 text-sm font-semibold"> Email</h1>
                    <input type="text" placeholder="email..." className="rounded border w-32 h-6 ring-1" value={email} onChange={(e)=>setEmail(e.target.value)} ></input>
                    <button className="px-2 py-1 rounded-xl border mt-3 hover:bg-amber-50" onClick={handleSumbit}>Sumbit</button>
            </div>

        </div>
    )
}
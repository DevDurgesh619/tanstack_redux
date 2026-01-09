"use client"
import { SignupSchema } from "@/lib/zod";
import { ROLE } from "@prisma/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Signup(){
    const router = useRouter()
    const [errors,setErrors]= useState<{name?:string,email?:string,password?:string,adminKey?:string}>({})
   const [form,setForm]= useState({
    name:"",
    email:"",
    password:"",
    adminKey:""
   })
    async function handleSumbit(){
        //request to svr
        const result = SignupSchema.safeParse(form);
        if(!result.success){
            const fieldErrors= result.error?.flatten().fieldErrors
            setErrors({
            name: fieldErrors?.name?.[0],
            email: fieldErrors.email?.[0],
            password: fieldErrors.password?.[0],
            })
            return
        }
        setErrors({})
        
        const Safedata = result.data
        const res = await fetch("/api/auth/signup",{
            method:"POST",
            headers:{"Content-Type": "application/json",},
            body:JSON.stringify({
                Safedata
            })
        })
        if(res.ok){
            router.push("/signin")
        }else{
            const data = await res.json()
            alert(data.message)
        }

    }
    return(
        <div className=" flex justify-center items-center">
            <div className="  h-64 w-48 border flex flex-col justify-center items-center rounded-xl ">
                    <h1 className="text-gray-700 text-sm font-semibold"> Name</h1>
                    <input type="text" placeholder="name..." className="rounded border w-32 h-6 ring-1" value={form.name} onChange={(e)=>
                         setForm((prev) => ({ ...prev, name: e.target.value }))} ></input>
                         {errors.name && <p className="text-red-500">{errors.name}</p>}
                     <h1 className="text-gray-700 text-sm font-semibold"> Email</h1>
                    <input type="text" placeholder="email..." className="rounded border w-32 h-6 ring-1" value={form.email} onChange={(e)=>
                        setForm((prev) => ({ ...prev, email: e.target.value }))} ></input>
                        {errors.email && <p className="text-red-500">{errors.email}</p>}
                     <h1 className="text-gray-700 text-sm font-semibold"> Password</h1>
                    <input type="text" placeholder="password..." className="rounded border w-32 h-6 ring-1" value={form.password} onChange={(e)=>
                       setForm((prev) => ({ ...prev, password: e.target.value }))} ></input>
                       {errors.password && <p className="text-red-500">{errors.password}</p>}
                    <h1 className="text-gray-700 text-sm font-semibold"> Admin_key</h1>
                    <input type="text" placeholder="password..." className="rounded border w-32 h-6 ring-1" value={form.adminKey} onChange={(e)=>
                        setForm((prev) => ({ ...prev, adminKey: e.target.value }))} ></input>
                         {errors.adminKey && <p className="text-red-500">{errors.adminKey}</p>}
                    <span>
                    <Link href={"/signin"}>
                    <h3 className="text-sm text-blue-600 font-bold">signin</h3>
                    </Link>
                    </span>
                    <button className="px-2 py-1 rounded-xl border mt-3 hover:bg-amber-50" onClick={handleSumbit}>Sumbit</button>
            </div>

        </div>
    )
}
"use client"
import { TodoSchema } from "@/lib/zod";
import { STATUS } from "@prisma/client";
import { useMutation,useQueryClient } from "@tanstack/react-query";
import { error } from "console";
import { useState } from "react"

export default function CreateTodo({id }:{id:number}){
    const queryClient = useQueryClient()
     const [form, setForm] = useState<{
        title: string
        description: string
        status: STATUS
        userId: number
        }>({
        title: "",
        description: "",
        status: STATUS.PENDING,
        userId: id,
        })
     const [errors,setErrors]= useState<{
        userId?: string
        title?: string
        description?: string
        status?: string
     }|any>({})
     const createTodoMutation = useMutation({
        mutationFn:async (safeData:any)=>{
            const res = await fetch("/api/todos",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(
                    safeData)
            })
            if(!res.ok)  throw new Error("Failed to create todo")
                 return res.json()
                
        },
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:["todos",id]
            })
            setForm({
            title:"",
            description:"",
            userId:id,
            status:STATUS.PENDING
           })
        }
        
     })
        async function handleClick(){

            const result = TodoSchema.safeParse(form);
            if(!result.success){
                const fieldErrors = result.error.flatten().fieldErrors
                setErrors({
                    userId:fieldErrors.userId?.[0],
                    title:fieldErrors.title?.[0],
                    description:fieldErrors.description?.[0],
                    status:fieldErrors.status?.[0]
                })
            }
            
            setErrors({});
            //@ts-ignore
            createTodoMutation.mutate(result.data)
          
        }
    return(
        <div className="sm:grid sm:grid-cols-4 dark:text-white p-4">
            <input 
            type="text" 
            placeholder="enter title " 
            className="h-10 w-48 border p-2 rounded-lg ring-amber-50" 
            value={form.title}
            onChange={(e)=>setForm((prev)=>({...prev,title:e.target.value}))}>
            </input>
            {errors.title &&  <p className="text-red-500">{errors.title}</p>}
            <input 
            type="text" 
            placeholder="enter desc " 
            className="h-10 w-48 border p-2 rounded-lg ring-amber-50" 
            value={form.description}
            onChange={(e)=>setForm((prev)=>({...prev,description:e.target.value}))}>
            </input>
             {errors.description &&  <p className="text-red-500">{errors.description}</p>}
            <select 
            className="h-12 w-48"
            onChange={(e)=>setForm((prev)=>({...prev,status:e.target.value as STATUS}))}
            value={form.status}>
                <option value={""}>
                    Select Status
                </option>
                <option value={STATUS.PENDING}>
                    PENDING
                </option>
                <option value={STATUS.COMPLETED}>
                    COMPLETE
                </option>
                 <option value={STATUS.FAILED}>
                    FAILED
                </option>
            </select>
            {errors.status &&  <p className="text-red-500">{errors.status}</p>}
            <button 
            className="px-2 py-1 h-12 w-36 rounded-md bg-black dark:text-black dark:bg-blue-300 text-md font-bold text-white hover:bg-gray-500 "
            type="button"
            onClick={handleClick}
            >
                {createTodoMutation.isPending?"Adding..":"Add Todo"}
            </button>
        </div>
    )
}
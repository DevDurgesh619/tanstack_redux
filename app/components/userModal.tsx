"use client"

import { Cross } from "lucide-react"
import { useEffect, useState } from "react"

export default function UserModal({userId,onClose}:{userId:number,onClose:()=>void}){
    const [todos,setTodos]= useState<any[]>([]) 
    const [loading,setLoading]= useState<boolean>(true)
    const [error,setError]=useState<string|null>(null)
    useEffect(()=>{
        const fetchData = async ()=>{
            try{
                const res = await fetch("http://localhost:3000/api/todos/get-todos",{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({
                        userId
                    })
                })
                const data = await res.json();
                setTodos(data.todos)
            }catch(e:any){
                console.error("This is the error: ",e)
                setError(e.message)
                setTodos([])
            }finally{
                setLoading(false)
            }
        }
        fetchData()
    },[])
    if(loading){
        return<div>todos loading...</div>
    }
    if(error){
        return <div>Error: {error}</div>
    }
    if(!todos){
        return <div>no todos found</div>
    }
    return(
        <div className="h-screen flex justify-center items-center bg-gray-50 ">
            <div className="bg-white w-72 h-72">
                <div className="flex justify-between items-center">
                    <h3>user tasks</h3>
                    <Cross onClick={onClose}/>
                </div>
                {todos.length===0 ?" no todos in data base":
                <div>{todos.map((t)=><div key={t.id}>
                        {t.title}     {t.status}
                </div>)}</div>}
            </div>
        </div>
    )
}
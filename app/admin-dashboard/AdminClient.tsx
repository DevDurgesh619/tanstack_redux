"use client"

import { useEffect, useState } from "react"
import Button from "../components/button";
import UserModal from "../components/userModal";

export function AdminClient(){
   const [users,setUsers]= useState<any[]>([])
   const [error,setError] =useState<string|null>(null);
   const [loading,setLoading] = useState(true)
   const [userId,setUserId]=useState<number>(0)
   const [open,setModal]= useState(false);
    useEffect(()=>{
         const fetchData = async ()=>{
                try{
                    const res = await fetch("http://localhost:3000/api/users",{
                        method:"GET",
                        headers:{"Content-Type":"application/json"}
                    })
                    if(!res.ok){
                    throw new Error(`HTTP error! status: server error`);
                    }
                    const data = await res.json();
                    setUsers(data.users ||[])
                }  
                
                catch(err:any){
                    console.error("This is the error: ",err)
                    setError(err.message)
                    setUsers([])
                }finally{
                    setLoading(false)
                }}
                fetchData()
                
    },[])
    if(loading){
        return <div>Loading...</div>
    }
    if(error){
        return<div>Error: {error}</div>
    }
    if(!users){
        return(<div>
            no users found
        </div>)
    }
    async function handleClick(){

    }
    return(
        <div className="p-3">
            {open ? <UserModal userId={userId} onClose={()=>setModal(false)}/>:
            <div>
                <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold"> Welcome Admin</h2>
                 <Button/>
            </div>
           <div className="">
            {users.map((u:any)=>
                <div key={u.id} className="grid grid-cols-2 hover:bg-gray-200 " 
                onClick={()=>{setModal(true)
                    setUserId(u.id)}
                }>
                    <h3 >{u.name}</h3>
                    <h3 > {u.email}</h3>
                     </div>
            )}
           </div>
            </div>
            }

        </div>
    )
}
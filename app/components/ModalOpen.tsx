"use client"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { on } from "events";
import { Cross } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { closeEditModal } from "../reduxSlice/todoSlice";

export function ModalOpen(){
    const {activeTodoId, isEditModalOpen ,selectedUserId} = useSelector((state:RootState)=>state.todo)
    const dispatch = useDispatch()
        const [form,setForm]=useState<{
            title:string,
            des:string,
            todoId:number|null
        }>({
            title:"",
            des:"",
            todoId:activeTodoId
        })
        const queryClient = useQueryClient();
        const updateMutation = useMutation({
            mutationFn: async (data:any)=>{
                const res = await fetch("/api/todos/get-todos",{
                method:"PATCH",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(
                    data
                )
            })   
            if(!res.ok){
                throw new Error("failed to update todo")
            }
            return res.json()
            },
            onSuccess:()=>{
                queryClient.invalidateQueries({queryKey:["todos",selectedUserId]})
                setForm({
                    title:"",
                    des:"",
                    todoId:null
                })
                dispatch(closeEditModal())
            }
        })
         async function handleClick(){
                     updateMutation.mutate(form)
        }
    return (
            <div className="h-72 w-72 bg-blue-50 border-blue-300 border-1 rounded-lg flex flex-col items-center space-y-2 ">
                <div className="flex flex-row justify-between gap-35 p-1">
                    <h2 className="text-lg font-bold text-blue-600">Edit</h2>
                    <Cross onClick={()=>dispatch(closeEditModal())}/>
                </div>
                <h2 className="text-lg font-bold text-blue-600"> Title</h2>
                <input 
                    type="text" 
                    placeholder="enter desc " 
                    className="h-10 w-48 border p-2 rounded-lg ring-amber-50" 
                    value={form.title}
                    onChange={(e)=>setForm((prev)=>({...prev,title:e.target.value}))}>
                </input>
                 <h2 className="text-lg font-bold text-blue-600"> Description</h2>
                 <input 
                    type="text" 
                    placeholder="enter desc " 
                    className="h-10 w-48 border p-2 rounded-lg ring-amber-50" 
                    value={form.des}
                    onChange={(e)=>setForm((prev)=>({...prev,des:e.target.value}))}>
                </input>
                <button 
                    className="px-2 py-1 h-12 w-36 rounded-md bg-black text-md font-bold text-white hover:bg-gray-500 "
                    type="button"
                    onClick={()=>{handleClick()
                        dispatch(closeEditModal())
                    }}
                    >
                    {updateMutation.isPending?"Updating..":"Update"}
                </button>
            </div>

        
    )
}
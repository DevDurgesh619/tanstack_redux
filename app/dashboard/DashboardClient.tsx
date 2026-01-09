"use client"
import {useInfiniteQuery, useMutation, useQuery, useQueryClient} from "@tanstack/react-query"
import Button from "../components/button"
import CreateTodo from "../components/create-todo"
import { STATUS } from "@prisma/client";
import { ModalOpen } from "../components/ModalOpen";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { openEditModal, selectStatus, selectUser } from "../reduxSlice/todoSlice";
import ThemeToggle from "../components/toggle";

type Todo ={
    todos:{
        title:string,
        description:string,
        status:STATUS,
        userId:number
    }[],
    pagination:{
        page:number,
        size:number,
        total:number,
        totalPages:number
    }
}
type FetchTodosParams = {
  userId: number
  page: number
  size: number,
  status:STATUS|string
}
export  function DashboardClient({userId}:{userId:number}){
    const PAGE_SIZE = 3
    const tableScrollRef = useRef<HTMLDivElement | null>(null)
    const loadMoreRef = useRef<HTMLDivElement | null>(null)
    const dispatch = useDispatch();
    const {activeTodoId, isEditModalOpen ,selectedUserId,status} = useSelector((state:RootState)=>state.todo)
    const queryClient =useQueryClient();
    const updateStatusMutation = useMutation({
        mutationFn:async(form:any)=>{
            console.log(form.id)
             const res = await fetch("/api/todos",{
            method:"PATCH",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(
                form
        )
        })
        if(!res.ok){
             throw new Error("Failed in updating todo")
        }
        return res.json()
        },
        onSuccess: ()=>{
            queryClient.invalidateQueries({
                queryKey:["todos",userId]
            })
           
        }
    });
    type Form ={
        status:string,
        id:number
    }
     const deleteTodoMutation = useMutation({
        mutationFn:async(Id:number)=>{
             const res = await fetch("/api/todos/delete",{
            method:"DELETE",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(
                Id
            )
        })
        if(!res.ok){
             throw new Error("Failed in updating todo")
        }
        return res.json()
        },
        onSuccess: ()=>{
            queryClient.invalidateQueries({
                queryKey:["todos",userId]
            })
           
        }
    });
    async function handleStatus(status:any,Id:any) {
        let form:Form ={status,id:Id}
        
       updateStatusMutation.mutate(form)
    }
    async function handleDelete(Id:number) {
         deleteTodoMutation.mutate(Id)
    }
    const fetchData = async ({
        userId,
        page,
        size,
        status
        }: FetchTodosParams) => {
        const response = await fetch(
            `http://localhost:3000/api/todos/get-todos?userId=${userId}&page=${page}&size=${size}&status=${status}`,
            {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            }
        )

        return response.json()
    }
   const {
  data,
  isLoading,
  isError,
  fetchNextPage,
  fetchPreviousPage,
  hasNextPage,
  hasPreviousPage,
  isFetchingNextPage
} = useInfiniteQuery({
  queryKey: ["todos", userId,status],
  queryFn: ({ pageParam = 1 }) =>
    fetchData({
      userId,
      page: pageParam,
      size: PAGE_SIZE,
      status
    }),
  initialPageParam: 1,
  getNextPageParam: (lastPage) => {
    const { page, totalPages } = lastPage.pagination
    if (lastPage.todos.length < PAGE_SIZE) {
    return undefined
  }
    return page < totalPages ? page + 1 : undefined
  },
  getPreviousPageParam: (firstPage) => {
    const { page } = firstPage.pagination
    return page > 1 ? page - 1 : undefined
  },
})
useEffect(() => {
  if (!loadMoreRef.current || !hasNextPage) return

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    },
    {
      root: tableScrollRef.current, // 👈 scroll container
      rootMargin: "100px",
      threshold: 0.1,
    }
  )

  observer.observe(loadMoreRef.current)

  return () => observer.disconnect()
}, [hasNextPage, isFetchingNextPage, fetchNextPage])



    if(!data) return<div>no data found</div>
    const todos =
  data?.pages.flatMap(page => page.todos) ?? []

    if(isLoading) return <div>loading....</div>
    if(isError) return <div>error....</div>
    if(!todos){
        return (<div>no todos present</div>)
    }

    return(
        <div className="min-h-screen " >
                {isEditModalOpen ?<div className="flex h-screen  items-center justify-center "> <ModalOpen /> 
             </div>:
                <div>
                      <div className="flex justify-between p-4">
                <h1 className="text-2xl text-black dark:text-red-500 font-bold">Dashboard</h1>
                <ThemeToggle/>
                <Button/>
            </div>
            <h1 className="font-bold text-black dark:text-white p-4">WELCOME {userId}</h1>
            <CreateTodo id={userId} />
            <select value={status} className="dark:text-white"
                             onChange={(e)=>dispatch(selectStatus(e.target.value))}>
                                <option value={""}>ALL</option>
                                <option value={STATUS.PENDING}>PENDING</option>
                                <option value={STATUS.COMPLETED}>COMPLETED</option>
                                 <option value={STATUS.FAILED}>FAILED</option>
                            </select>
             <div   ref={tableScrollRef}
                     className="h-[210px] overflow-y-auto border">
            <table className="table-auto  border-collapse border-1 text-center dark:text-white">
                <thead className="border-1" >
                    <tr className="border-1" >
                        <th className="px-4 py-2 border-1" >title</th>
                        <th className="px-4 py-2 border-1">description</th>
                        <th className="px-4 py-2 border-1">status</th>
                        <th className="px-4 py-2 border-1">delete</th>
                    </tr>
                </thead>
                <tbody>
                    {todos.map((todo:any)=>
                    <tr className="border hover:bg-gray-100 dark:hover:bg-amber-900"  key={todo.id*Math.random()}>
                        <td className="border hover:cursor-pointer" onClick={()=>{
                            dispatch(selectUser(userId))
                            dispatch(openEditModal(todo.id))
                           }}>{todo.title}</td>
                        <td className="border hover:cursor-pointer" onClick={()=>{
                            dispatch(selectUser(userId))
                              dispatch(openEditModal(todo.id))
                           }}>{todo.description}</td>
                        <td className="border" >
                            <select value={todo.status}
                             onChange={(e)=>{ const newStatus =e.target.value 
                                 handleStatus(newStatus as STATUS,todo.id)}}>
                                <option value={"All"}>select</option>
                                <option value={"PENDING"}>PENDING</option>
                                <option value={"COMPLETED"}>COMPLETED</option>
                                 <option value={"FAILED"}>FAILED</option>
                            </select>
                        </td>
                         <td className="border p-1"> <button className="px-2 py-1 bg-black w-36 h-12 rounded dark:hover:bg-amber-200 hover:bg-gray-700 text-white dark:bg-white dark:text-black"
                          onClick={()=>{
                            handleDelete(todo.id)}}>delete</button>
                            </td>
                    </tr>)}
                </tbody>
            </table>
            {hasNextPage && (
              <div ref={loadMoreRef} className="h-10" />
            )}
            {isFetchingNextPage && (
            <div className="text-center py-2">Loading more...</div>
            )}
            </div>
                </div>
                }
                
        </div>
    )
}

import Button from "../components/button";
import { getUser } from "@/lib/user-info";
import CreateTodo from "../components/create-todo";
import { GetTodos } from "../components/getTodos";
import {DashboardClient} from "./DashboardClient";

export default async function Dashboard (){
    const user = await getUser()
    if(!user){
        return 
    }
    return(
        <DashboardClient userId={user.id}/>
    )
}
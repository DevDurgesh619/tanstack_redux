export  function GetTodos({userId}:{userId:number}){
    async function getData(){
        const response = await fetch("http://localhost:3000/api/todos/get-todos",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            userId
        })
    })
    const data = await response.json();
    return data
    }
    const Data = getData()
    return (
        <div className="p-4">
            <table className="table-auto  border-collapse border-1 text-center ">
                <thead className="border-1" >
                    <tr className="border-1" >
                        <th className="px-4 py-2 border-1" >title</th>
                        <th className="px-4 py-2 border-1">description</th>
                        <th className="px-4 py-2 border-1">status</th>
                    </tr>
                </thead>
                <tbody>
                    {Data.todos.map((todo:any)=>
                    <tr className="border" key={todo.id}>
                        <td className="border" >{todo.title}</td>
                        <td className="border" >{todo.description}</td>
                        <td className="border" >{todo.status}</td>
                    </tr>)}
                </tbody>
            </table>
        </div>
    )
}
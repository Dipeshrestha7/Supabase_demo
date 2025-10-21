import { useEffect, useState } from "react";
import { supabase } from "./assets/supabase-client";

interface Task{
  id: number;
  title:string;
  description:string;
  created_at:string
}

const App = () => {

  const [newTask, setNewTask] = useState({
    title:"",
    description:""
  });
  const [task, setTask] = useState<Task[]>([])
  const [newDescription, setNewDescription] = useState("")

  const fetchTask = async () =>{
    const {error,data} = await supabase.from("task").select("*").order( "created_at",{ascending: true})

    if(error){
      console.log("Error to fetch");
      return;
    }

    setTask(data)

  }



  useEffect(() =>{
    fetchTask()
  })


  const deleteTask = async (id: number)  =>{

    const {error} = await supabase.from("task").delete().eq("id", id)

    if (error) {
      console.error("Error deleting task", error.message);
      return;
    }
  }
  const updateTask = async (id: number)  =>{

    const {error} = await supabase.from("task").update({description: newDescription}).eq("id", id)

    if (error) {
      console.error("Error updating task", error.message);
      return;
    }
  }

  const handelSubmit = async (e: any)  =>{
    e.preventDefault();

    const {error} = await supabase.from("task").insert(newTask).single();

    if (error) {
      console.error("Error adding task", error.message);
      return;
    }

    setNewTask({
        title:"",
        description:""
      })
  }


  return (
    <>
    <div className="w-full h-full bg-black flex flex-col items-center justify-center text-white">
      <div className="w-full h-full flex flex-col justify-center items-center  p-24">
        <h1 className="text-3xl pb-4">Task Manager CRUD</h1>
        <form className="bg-neutral-700 border p-5" onSubmit={handelSubmit}>
          <input onChange={(e) =>setNewTask((prev) =>({...prev, title: e.target.value}))} className="p-2 m-2 border-2 border-gray-600 rounded-md bg-gray-500 w-full h-full text-gray-700" placeholder="Title" type="text" />
          <textarea onChange={(e) =>setNewTask((prev) =>({...prev, description: e.target.value}))} className="p-2 m-2 border-2 border-gray-600 rounded-md text-gray-700 w-full h-full" placeholder="Description" />

          <button className="p-2 w-full border-2 border-blue-800 bg-black hover:bg-blue-800" type="submit">
            Add Task
          </button>
        </form>
      </div>

      <div>
        <div className="bg-neutral-700 flex flex-col justify-center items-center border p-5">
          {task.map((tasks,id) =>(
            <div className="flex flex-col  border-2 border-gray-600 p-4" key={id}>
              <p className="p-2 m-2  rounded-md bg-gray-500 w-full h-full text-gray-700"> {tasks.title}</p>
              <p className="p-2 m-2  rounded-md text-gray-700 w-full h-full"> {tasks.description}</p>

              <div className="flex flex-col p-4"> 
                <textarea onChange={(e) =>setNewDescription(e.target.value)} className="w-full p-2 m-2 border-2 border-neutral-700"></textarea>
                <input onClick={() =>updateTask(tasks.id)} className="p-2 m-2 w-full   border-2 border-blue-800 bg-black hover:bg-blue-800" type="button" value="Edit" />
                <input onClick={() =>deleteTask(tasks.id)} className="p-2 m-2 w-full border-2 border-blue-800 bg-black hover:bg-blue-800" type="button" value="Delete" />
              </div>
            </div>

            
          ))}

          
        </div>
      </div>
    </div>

    
    </>
  )
}

export default App
import { useEffect } from "react";
import "./App.css";
import { useState } from "react";
function App(){
  const [todos,setTodos]=useState([]);
  const [newTask,setNewTask]=useState("");
  useEffect(()=>{
    async function fetchTasks(){
      try
        {
          let tasks=await fetch('http://localhost:5000/tasks');
          tasks=await tasks.json();
          setTodos(tasks);
        }
        catch(err){
          console.log(err);
        };
    }
    fetchTasks();
  },[]);
  function handleChange(e){
    setNewTask(e.target.value);
  }
  function addTask(){
    async function add(){
      try{let task=await fetch('http://localhost:5000/tasks', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ title: newTask })
                  });
      task=await task.json();
      setTodos([...todos,task]);}
      catch(err){
        console.log(err);
      }
    }
    add();
    setNewTask("");
  }
  function deleteTask(id){
    async function deleteFromDB(){
      try{let tasks=await fetch(`http://localhost:5000/tasks/${id}`, {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' }                     
                  });
      tasks=await tasks.json();
      setTodos(todos.filter(t => t._id !== id))}
      catch(e){
        console.log(e);
      }
    }
    deleteFromDB();
  }
  async function toggleComplete(id){   
    try{let currtask=todos.find((o)=>o._id==id);
    let newvalue=!currtask.completed;
    let task=await fetch(`http://localhost:5000/tasks/${id}`,{
      method:'PUT',
      headers:{
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({completed:newvalue})
    });
    task=await task.json();
    setTodos(todos.map((t)=>{
      if(t._id==id){
        return task;
      }
      else{
        return t;
      }
    }));}
    catch(e){
      console.log(e);
    }
  }
  return(
    <div>
      <h2>Smart Task Manager</h2>
      <input type="text" onChange={handleChange} value={newTask}/>
      <button onClick={addTask} id="add">Add Task</button>
      <ul>
        {
          todos.map((obj)=>{
            return (
            <div key={obj._id} className="task">
              <button onClick={()=>toggleComplete(obj._id)}>Mark completed</button>
              <p style={{textDecoration:obj.completed?"line-through":"none"}}>{obj.title}</p>
              <button onClick={()=>deleteTask(obj._id)}>Delete Task</button>
            </div>);
          })
        }
      </ul>

    </div>
  );

}
export default App;
import { useEffect } from "react";
import "./App.css";
import { useState } from "react";
import LoginForm from "./LoginForm";
import SignUp from "./SignUp";
function App() {
  const [showSignup, setShowSignup] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    async function fetchTasks() {
      try {
        let tasks = await fetch('http://localhost:5000/tasks', {
          headers: { "authorization": `Bearer ${token}` }
        });
        tasks = await tasks.json();
        setTodos(tasks);
      } catch (err) {
        console.log(err);
      }
    }
    if (token) fetchTasks();
  }, [token]);

  function handleChange(e){
    setNewTask(e.target.value);
  }
  function logout(){
    setToken(null);
    localStorage.removeItem('token');
  }
  function addTask(){
    async function add(){
      try{let task=await fetch('http://localhost:5000/tasks', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' ,'authorization':`Bearer ${token}`},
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
                        headers: { 'Content-Type': 'application/json','authorization':`Bearer ${token}` }                     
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
        'Content-Type': 'application/json','authorization':`Bearer ${token}`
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
  if (!token) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        {showSignup
          ? <SignUp onSuccess={() => setShowSignup(false)} />
          : <LoginForm setToken={setToken} />}
        <button className="auth-switch" onClick={() => setShowSignup(!showSignup)}>
          {showSignup ? "Already have an account? Log in" : "New here? Sign up"}
        </button>
      </div>
    </div>
  );
}

return (
  <div className="page">
    <h2>Smart Task Manager</h2>
    <div className="add-row">
      <input type="text" onChange={handleChange} value={newTask} placeholder="What needs doing?" />
      <button onClick={addTask} id="add">Add</button>
    </div>
    <ul>
      {todos.map((obj) => (
        <div key={obj._id} className="task">
          <button onClick={() => toggleComplete(obj._id)}>
            {obj.completed ? "[x]" : "[ ]"}
          </button>
          <p style={{ textDecoration: obj.completed ? "line-through" : "none" }}>{obj.title}</p>
          <button onClick={() => deleteTask(obj._id)}>Delete</button>
        </div>
      ))}
    </ul>
    <button className="logout-btn" onClick={logout}>Log out</button>
  </div>
  );
 
}
export default App;
import { useState } from "react";
function LoginForm({setToken}){
    const [error,setError]=useState("");
    const [e,setE]=useState("");
    const [p,setP]=useState("");
    function handleMailChange(e){
        setE(e.target.value);
    }
    function handlePassChange(e){
        setP(e.target.value);
    }
    async function submit(){
        let res=await fetch('http://localhost:5000/login',{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email:e,password:p})
        });
        res=await res.json();
        if(!res.token){
            setError(res.message);
            return;
        }
        localStorage.setItem("token",res.token);
        setToken(res.token);
    }
    return (
  <div>
    <h2>Welcome back</h2>
    <p className="auth-subtitle">Log in to see your tasks</p>
    <input type="email" onChange={handleMailChange} placeholder="Email" />
    <input type="password" onChange={handlePassChange} placeholder="Password" />
    {error && <p className="auth-error">{error}</p>}
    <button onClick={submit}>Log in</button>
  </div>
);
}
export default LoginForm;
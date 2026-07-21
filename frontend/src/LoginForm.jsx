import { useState } from "react";
function LoginForm({setToken}){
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
        localStorage.setItem("token",res.token);
        setToken(res.token);
    }
    return(
        <div>
            <input type="email" name="email" id="email" onChange={handleMailChange} />
            <input type="password" name="password" id="pass" onChange={handlePassChange}/>
            <button onClick={submit}>Submit</button>
        </div>
    );
}
export default LoginForm;
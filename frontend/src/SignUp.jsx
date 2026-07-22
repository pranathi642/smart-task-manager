import { useState } from "react";
function SignUp({onSuccess}){
    const [error,setError]=useState("");
    const [u,setU]=useState("");
    const [e,setE]=useState("");
    const [p,setP]=useState("");
    function changeUsername(e){
        setU(e.target.value);
    }
    function changeEmail(e){
        setE(e.target.value);
    }
    function changePass(e){
        setP(e.target.value);
    }
    async function signin(){
        let res=await fetch('http://localhost:5000/signup',{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({username:u,email:e,password:p})
        });
        res=await res.json();
        if(!res.message){
            onSuccess();
        }else{
            setError("Email already in use. Please use another email");
            return;
        }
    }
    return (
        <div>
            <h2>Create your account</h2>
            <p className="auth-subtitle">Enter the following details</p>
            <label htmlFor="username">Username :</label><input type="text" name="username" id="username" value={u} onChange={changeUsername} />
            <label htmlFor="email">enter your email :</label><input type="email" name="email" id="email" value={e} onChange={changeEmail}/>
            <label htmlFor="password">Password :</label><input type="password" name="password" id="password" value={p} onChange={changePass} />
            {error && <p className="auth-error">{error}</p>}
            <button onClick={signin}>Sign in</button>
        </div>
    );
}
export default SignUp;
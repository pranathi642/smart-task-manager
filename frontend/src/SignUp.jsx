import { useState } from "react";
function SignUp({onSuccess}){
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
        onSuccess();
    }
    return (
        <div>
            <input type="text" name="username" id="username" value={u} onChange={changeUsername} />
            <input type="email" name="email" id="email" value={e} onChange={changeEmail}/>
            <input type="password" name="password" id="password" value={p} onChange={changePass} />
            <button onClick={signin}>Sign in</button>
        </div>
    );
}
export default SignUp;
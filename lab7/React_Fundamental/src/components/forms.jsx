import React from 'react'
import { useState } from 'react'


//     const [username,setUsername]=useState("");
//     const[password,setPassword]=useState("");

//     const handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log(username,password);
//     }

const Login19=()=>{
    const handleLogin=async (formData)=>{
        const username=formData.get("username");
        const password=formData.get("password");
        console.log(username,password);
        
        

    }



  return (
    <div>
        <form action={handleLogin}>
        <input type="text" name="username" placeholder='enter username' / >
        <input type="password"
        name="password" placeholder='enter password'/>
        <button>Login</button>
        </form>
    </div>
  )
}

export default Login19;
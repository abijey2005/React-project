import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookies"
import LiquidEther from "./liquid" 
import nature from '../assets/nature.avif'

export default function SignUp(){

    let[name,setName]=useState("");
    let[email,setEmail] =useState("")
    let[password,setPassword] =useState("")
    let[repassword,setRepassword] =useState("")
     const emailregex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  const passwordregex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,32}$/
    const navigate =useNavigate()

     function checked(e){
        e.preventDefault()
        if (name.length < 3) {
      alert("Name must be at least 3 characters");
      return;
    }
    if (!emailregex.test(email)) {
      alert("Invalid email")
      return;
    }
    if (!passwordregex.test(password)) {
      alert("Weak password")
      return;
    }
    if (password !== repassword) {
      alert("Passwords do not match")
      return;
    }
        let pay ={
            Name:name ,
            Email:email,
            Password:password
        }
        axios.post("https://partice-38412-default-rtdb.firebaseio.com/user.json",pay).then(()=>{
           Cookies.setItem("user", pay,{expires:1/24})
              alert("signup sucessfully")
           setTimeout(()=>{
            navigate("/")
           },1500)
        }).catch((err)=>{
            console.log(err)
        })

    }
    
    return(
        <>
         <div style={{ width: '100%', height: 600, position: 'relative' }}>
          <LiquidEther
            colors={[ 'white  ', 'aqua', 'white' ]}
            mouseForce={20}
            cursorSize={100}
            isViscous
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={false}
            autoDemo
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
            color0="white"
            color1="aqua"
            color2="white"
        />
    <div
      className="absolute inset-0 z-10 flex items-center justify-center text-white bg-no-repeat"
    >
      <form onSubmit={checked} className="bg-transparent backdrop-blur p-8 rounded-xl shadow-xl w-[350px] flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center text-orange-600">
          Sign Up
        </h2>

        <input className="border px-3 py-2 rounded outline-orange-500" type="text"placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)}
        />
        <input className="border px-3 py-2 rounded outline-orange-500"type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}
        />
        <input className="border px-3 py-2 rounded outline-orange-500" type="password" placeholder="Enter password" value={password}onChange={(e) => setPassword(e.target.value)}
        />
        <input className="border px-3 py-2 rounded outline-orange-500" type="password" placeholder="Confirm password" value={repassword} onChange={(e) => setRepassword(e.target.value)}/>

        <button type="submit"className="bg-orange-600 text-white py-2 rounded hover:bg-black transition-all duration-300 ease-out hover:scale-110 hover:shadow-xl active:scale-95" >
          Create Account
        </button>
      </form>
    </div>
    </div>
  </>
    )    
  }

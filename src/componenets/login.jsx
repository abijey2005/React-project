import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookies"
import LiquidEther from "./liquid" 

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [login, setLogin] = useState(false)
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault();

    axios.get("https://partice-38412-default-rtdb.firebaseio.com/user.json").then((res) => {
        const users = res.data
        if (!users) {
          alert("No users found")
          return
        }

        const user = Object.values(users).find(
          (u) => u.Email === email && u.Password === password
        )

        if (user) {
          Cookies.setItem("user",user)
          setLogin(true)
          alert("Login successful")
          setTimeout(()=>{
            navigate("/")
          },1500)
        } else {
          alert("Invalid")
        }
      })
  }

  function logout() {
    localStorage.removeItem("user")
    setLogin(false)
  }

  return (
    <>
    <div style={{ width: '100%', height: 600, position: 'relative' }}>
  <LiquidEther
    colors={[ 'blue  ', 'blue', 'aqua' ]}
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
    color0="blue"
    color1="blue"
    color2="aqua"
/>

    <div
     className="absolute inset-0 z-10 flex items-center justify-center text-white bg-no-repeat"
     
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-[300px] mx-auto mt-40" >
        <input className="border p-2 rounded" type="email"placeholder="Enter email here" value={email} onChange={(e) => setEmail(e.target.value)}/>

        <input className="border p-2 rounded"type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)}/>

        {!login ? (
          <button className="bg-orange-600 text-white py-2 rounded hover:bg-black transition">
            Login
          </button>
        ) : (
          <button
            type="button"onClick={logout()} className="bg-black text-white py-2 rounded" >
            Logout
          </button>
        )}
      </form>
      </div>
      </div>
    </>
  )
}

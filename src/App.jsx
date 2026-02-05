import './App.css'
import Header from './componenets/header'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignUp from './componenets/signup'
import Login from './componenets/login'
import Home from './componenets/home';

function App() {
  return (
    <>
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/signup" element={<SignUp />} />
        <Route path='/login' element={<Login/>}/>
      </Routes>

      

    </BrowserRouter>

    </>
  )
}

export default App

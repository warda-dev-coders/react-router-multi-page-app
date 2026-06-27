import { useState } from 'react'
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from "./Pages/Contact";
import Users from './Pages/Users';
import './App.css'
import { Route, Routes } from 'react-router-dom';
import {Link} from 'react-router-dom';
function App() {
 

  return (
    <>
    <nav>
      <Link to="/">Home</Link>|{" "}
      <Link to="/About">About</Link>|{" "}
      <Link to="/Contact">Contact</Link>|{" "}
      <Link to="/User/1">User</Link>
    </nav>
   <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Contact' element={<Contact/>}/>
      <Route path='/Users/:id' element={<Users/>}/>
    </Routes>
    </>
  );
}

export default App

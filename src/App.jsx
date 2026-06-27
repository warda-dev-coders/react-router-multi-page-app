import { useState } from 'react'
import Home from './pages/Home';
import About from './pages/About';
import Contact from "./pages/Contact";
import './App.css'
import { Route, Routes } from 'react-router-dom';
import {Link} from 'react-router-dom';

function App() {
 

  return (
    <>
    <nav>
      <Link to="/">Home</Link>|{" "}
      <Link to="/About">About</Link>|{" "}
      <Link to="/Contact">Contact</Link>
    </nav>
   <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Contact' element={<Contact/>}/>
    </Routes>
    </>
  );
}

export default App

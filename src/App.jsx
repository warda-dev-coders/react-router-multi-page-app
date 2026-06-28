import { useState } from 'react'
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from "./Pages/Contact";
import Users from './Pages/Users';
import './App.css'
import Layout from "./Layout";
import { Route, Routes } from 'react-router-dom';
import {Link} from 'react-router-dom';
function App() {
 

  return (
    <>

     <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="User/:id" element={<Users />} />
      </Route>
    </Routes>
    </>
  );
}

export default App

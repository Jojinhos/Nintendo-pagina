import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './componentes/Header'



import Admin from './paginas/Admin'
import Juegos from './paginas/Juegos'
import Contacto from './paginas/Contacto'

import './App.css'
import Login from './componentes/Login'


function App() {
 

  return (
    <>

      <BrowserRouter>
        <Header/>
        
        <div class="area-todo">
        <Routes>
          <Route path="/" element={<Juegos/>}/>
          <Route path="/paginas/Admin" element={<Admin/>}/>
          <Route path="/paginas/Contacto" element={<Contacto/>}/>
          <Route path="/login" element={<Login/>}/>
        </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App;

import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './componentes/Header'



import SuperMarioSunshine from './paginas/SuperMarioShunshine'
import Juegos from './paginas/Juegos'
import Contacto from './paginas/Contacto'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Header/>
        <div class="area-todo">
        <Routes>
          <Route path="/paginas/Juegos" element={<Juegos/>}/>
          <Route path="/paginas/SuperMarioSunshine" element={<SuperMarioSunshine/>}/>
          <Route path="/paginas/Contacto" element={<Contacto/>}/>
          
        </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App;

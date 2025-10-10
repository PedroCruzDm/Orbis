import { useState } from 'react'
import { InicioPage } from './components/Inicial_Page/Inicio_page'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <InicioPage />
  )
}

export default App
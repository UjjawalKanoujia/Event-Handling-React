import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setname] = useState(0)
  
  const handleclick = () =>{
    alert("I'm clicked")
  }

  const handlechange = (e)=> {
    setname(e.target.value)
  }

  return (
    <>
      <div className="button">
        <button onClick={handleclick}>click me</button>
      </div>

      <input type="text" value={name} onChange={handlechange} />
    </>
  )
}

export default App

import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const minus = () => setCount(prev => prev - 1)
  const add = () => setCount(prev => prev + 1)

  return (
    <div>
      <button onClick={minus}>-</button>
      <p>{count}</p>
      <button onClick={add}>+</button>
    </div>
  )
}

export default App

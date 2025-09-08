import { useState } from 'react'
import './App.css'

function HienThiSo({num}){
  return <strong>Gia tri hien tai: {num}</strong>
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HienThiSo num = {count}/> <br/>
      <button onClick={() => {setCount(count + 1)}}>+</button>
      <button onClick={() => {setCount(count - 1)}}>-</button>
    </>
  )
}

export default App

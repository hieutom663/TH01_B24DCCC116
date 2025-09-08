import { useState } from 'react'
import './App.css'

function Box({mau}){
  return(
    <>
    <div style={{background:mau, width:'100px', height: '100px'}}></div>
    </>
  )
}

function App() {
  const [maux, setmaux] = useState('green')

  return (
    <>
      <button onClick={() => {setmaux('red')}}>red</button>
      <button onClick={() => {setmaux('blue')}}>blue</button>
      <button onClick={() => {setmaux('green')}}>green</button>
      <button onClick={() => {setmaux('yellow')}}>yellow</button>
      <Box mau= {maux}/>
    </>
  )
}

export default App

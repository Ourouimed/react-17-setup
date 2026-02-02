import React, { useState } from 'react'
export default function App() {
  const [count , setCount ] = useState(0)
  const [IamDisabled] = useState(true)
  return (
    <div>
      <h1>Enzyme Demo</h1>
      <button id='click-me' disabled={IamDisabled} onClick={()=>{
        setCount(prev => prev + 1)
      }}>Click me</button>

      
      <p>You clicked me :: {count}</p>
    </div>
  )
}

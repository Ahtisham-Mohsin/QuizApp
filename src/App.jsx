import React, { useState } from 'react'
import Quiz from './components/quiz.jsx'
 import './index.css'
const App = () => {
  const [toggle,setoggle]=useState(false);
function ontoggle()
{
  setoggle(!toggle);
}

  return (
   

    <div className={toggle ? "appdark" : "applight"}>
       <button className='bt' onClick={ontoggle}>Toggle</button> 
      <Quiz/>
    </div>
  )
}

export default App

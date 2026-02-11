// import {useState} from "react"


// function App(){
//   // let count=0
//   // function increCount(){
//     // count=count++
//   // }
//   // function increCount(){
//   // }
//   const[count,setCount]=useState(0)   //3
//   return (
//     <div>
//       <h1>10000Coders {count}</h1>
//       <h2>hyd kphb {count}</h2>
//       <h3>500072</h3>

//       <button onClick={()=>{setCount(count+1)}}>+</button>
//       <p>{count}</p>
//       <button onClick={()=>{setCount(count-1)}}>-</button>
//     </div>
//   )
// }

// export default App










import React from "react";
import Counter from "./Counter";
import BgChanger from "./BgChanger";
import InputHandler from "./InputHandler";
import { Routes,Route} from 'react-router-dom'
import Navbar from "../Navbar";
function App() {
  return (
    <div>
      <Navbar />
      <h1>MainComp</h1>
      <Routes>
        <Route path="/counter" element={<Counter />}/>
        <Route path="/bgChanger" element={<BgChanger />}/>
        <Route path="/inputHandler" element={<InputHandler />}/>
      </Routes>

    </div>
  )
}

export default App 
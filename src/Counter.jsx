import {useState} from "react"


function Counter(){
  // let count=0
  // function increCount(){
    // count=count++
  // }
  // function increCount(){
  // }
  const[count,setCount]=useState(0)   
  const[c,setC]=useState("vamsi")
  return (
    <div>
      <h1>10000Coders {count}</h1>
      <h2>hyd kphb {count}</h2>
      <h3>500072</h3>
      
      <button onClick={()=>{setCount(count+1)}}>+</button>
      <p>{count}</p>
      <button onClick={()=>{setCount(count-1)}}>-</button>
    </div>
  )
}

export default Counter 
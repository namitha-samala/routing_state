import React, { useState } from "react";

function InputHandler(){
    const [inputValue,setInputvalue]=useState("")
    return (
        <div>
            <input type="text" placeholder="enter something here" onChange={(e)=>setInputvalue(e.target.value)} />
            <h1>{inputValue}</h1>
        </div>
    )
}

export default InputHandler
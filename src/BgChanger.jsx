import React,{useState} from "react";

function BgChanger(){
    const [bgColor,setBgColor]=useState({"clr":'black',"padding":"30px"})
    function changeClr(p){
        setBgColor({...bgColor,clr:p})
    }
    return (
        <div style={{backgroundColor:bgColor.clr,padding:bgColor.padding}}>
            <button onClick={()=>changeClr("red")}>red</button>
            <button onClick={()=>changeClr("green")}>green</button>
            <button onClick={()=>changeClr("yellow")}>yellow</button>
            <button onClick={()=>changeClr("orange")}>orange</button>
        </div>
    )
}

export default BgChanger
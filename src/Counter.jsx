import { useState } from "react";
function Counter() {
    const[count,setCount]=useState(0)
    let ct=()=> {
        setCount(count+1)
    }
  return (
    <>
    <button onClick={ct}>Count{count}</button>
    </>
  )
}

export default Counter
import React from 'react'
import { useState } from 'react';


const Mycomponent = () => {
    const [counter,setCounter]=useState(0);
  return (

    <>

    <p>counter:{counter}</p>
    <button onClick={()=>setCounter(counter+1)} style={{margin:"3px"}}>increment{counter}</button>
    {/* <button onClick={()=>setCounter(counter*0) } style={{margin:"3px"}}>zero{counter}</button>
    <button onClick={()=>setCounter(counter-1)} style={{margin:"3px"}}>decrement{counter}</button> */}
    </>
  )
}


const Decrement=()=>{

    const [count,setCount]=useState(0)
    return(
        <>
        <button onClick={()=> {if(count<10){setCount(count+1)}}} style={{margin:"3px"}}>click me{count}</button>
        </>

    )
}


export { Mycomponent, Decrement };




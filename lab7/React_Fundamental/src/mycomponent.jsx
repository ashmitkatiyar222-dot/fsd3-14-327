import React from 'react'
import { useState } from 'react';


const Mycomponent = () => {
    const [counter,setCounter]=useState(0);
  return (

    <>

    <p>counter:{counter}</p>
    <button onClick={()=>setCounter(counter+1)}>increase</button>
    </>
  )
}

export default Mycomponent
import React from 'react'
import { useState, useEffect } from 'react';

function Products() {

    const [product,setProduct]=useState([])
    const loadProduct=async()=>{
        try{
            const res=await fetch("https://dummyjson.com/products")
            const data=await res.json()
            setProduct(data);
            console.log(data);

            

        }catch(error){
            console.log(error)

        }
    };

    useEffect(()=>{
        loadProduct();
    },[]);

  return (
    <div>
    
    </div>
  )
}

export default Products
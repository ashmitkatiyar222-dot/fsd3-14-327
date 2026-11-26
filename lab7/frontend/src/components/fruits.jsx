// import React from 'react'

// function fruits() {
//     const{fruitName, price, quantity, rating} = props.fruit;
//   return (
//     <>
//     <img src={props.fruit.picUrl} alt={props.fruit.bname} />
//     <h1>{props.fruit.bname}</h1>
//     <h2>${props.fruit.price.toFixed(2)}</h2>
//     <p>Quantity: {props.fruit.quantity}</p>
//     <p>Rating: {props.fruit.rating} stars</p>
//     </>   
//   )
// }

// export default fruits    

 const products = [
    {title: "Cabbage" , id: 1, isFruit: false},
     {title: "Apple" , id: 1, isFruit: true},
     {title: "Banana" , id: 1, isFruit: true},
     {title: "Potato" , id: 1, isFruit: false},
]


const ListItems=products.map((item)=>{
    return <li key={item.id} style={{ color: item.isFruit ? 'green' : 'brown' }}>
        {item.title}
    </li>;
});




function Fruits() {
  return (
    <>
    <ul>{ListItems}</ul>
    </>
  )
}

export default Fruits 



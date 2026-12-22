// import BookList from "./BookList";






// function HELLO(args) {
//   return (
//     <>
//       <h1>{args.name}</h1>
//       <img src={args.image} style={{ height: "100px", width: "75px" }} />
//       <h2>RS. {args.price}</h2>
//       <h3>Author:- {args.author}</h3>
//       <h4>Rating:- {args.rating}</h4>
//     </>
//   );
// }

// function Books() {
//   const books = [
//     {
//       id: 1,
//       name: "Atomic Habits",
//       author: "James Clear",
//       price: 499,
//       rating: 4.8,
//       image: "https://m.media-amazon.com/images/I/81wgcld4wxL.jpg"
//     },
//     {
//       id: 2,
//       name: "The Alchemist",
//       author: "Paulo Coelho",
//       price: 299,
//       rating: 4.5,
//       image: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg"
//     },
//     {
//       id: 3,
//       name: "Rich Dad Poor Dad",
//       author: "Robert Kiyosaki",
//       price: 399,
//       rating: 4.6,
//       image: "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg"
//     },
//     {
//       id: 4,
//       name: "Ikigai",
//       author: "Hector Garcia",
//       price: 349,
//       rating: 4.3,
//       image: "https://m.media-amazon.com/images/I/71lJB6C0n1L.jpg"
//     },
//     {
//       id: 5,
//       name: "Deep Work",
//       author: "Cal Newport",
//       price: 450,
//       rating: 4.4,
//       image: "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg"
//     },
//     {
//       id: 6,
//       name: "The Psychology of Money",
//       author: "Morgan Housel",
//       price: 399,
//       rating: 4.7,
//       image: "https://m.media-amazon.com/images/I/81cpDaC9e0L.jpg"
//     },
//     {
//       id: 7,
//       name: "Think and Grow Rich",
//       author: "Napoleon Hill",
//       price: 299,
//       rating: 4.2,
//       image: "https://m.media-amazon.com/images/I/71UypkUjStL.jpg"
//     },
//     {
//       id: 8,
//       name: "1984",
//       author: "George Orwell",
//       price: 249,
//       rating: 4.5,
//       image: "https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg"
//     },
//     {
//       id: 9,
//       name: "Harry Potter and the Sorcerer's Stone",
//       author: "J.K. Rowling",
//       price: 599,
//       rating: 4.9,
//       image: "https://m.media-amazon.com/images/I/81iqZ2HHD-L.jpg"
//     },
//     {
//       id: 10,
//       name: "The Subtle Art of Not Giving a F*ck",
//       author: "Mark Manson",
//       price: 450,
//       rating: 4.1,
//       image: "https://m.media-amazon.com/images/I/71QKQ9mwV7L.jpg"
//     }
//   ];

//   return books;
// }

// function App() {
//   return (
//     <>
//       <h1>Hello React</h1>

//       <HELLO name="Cooking Shooking" price="500" author="Ashmit" />

//       {Books().map((item) => (
//         <HELLO key={item.id} {...item} />
//       ))}
//     </>
//   );
// }

// export default App;


// function must return single element
// <> </> : fragments can be used to group multiple elements
// component - any js function returns html directly
//  component can be called as html tag
// the tag must be closed
// component first character must be capital

// import BookList from "./components/BookList";

import { useState } from "react";

// function App() {
//    const [counter,setCounter]=useState(0)

//   function handleclick(){
//     setCounter(counter+1)
//     console.log(counter)
//   }
//   function decrement(){
//     setCounter(counter-1)
//     console.log(counter)
//   }
//   function zero(){
//     setCounter(counter*0)

//   }
 
//   return (
//     <>
//       <h1>Hello React</h1>
//       {/* <BookList /> */}
//       <h2>Counter:{counter}</h2>
//       <button onClick={handleclick} style={{margin:"3px"}}>increase</button>
//       <button onClick={zero} style={{margin:"3px"}}>zero</button>
//       <button onClick={()=>setCounter(counter+1)} style={{margin:"3px"}}>decrease</button>
//     </>
//   );
// }

import { Mycomponent, Decrement }  from "./mycomponent";
import Products from "./components/products.jsx";
import Login19 from "./components/forms.jsx"


function App(){
   const[count,setCount]=useState(0)
  return(
   
    <>

    {/* <Mycomponent/>
    <Decrement/> */}
    <Login19/>


    </>
  )
}

export default App;


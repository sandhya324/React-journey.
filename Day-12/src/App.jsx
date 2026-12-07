import { useEffect, useState } from "react";

// function App() {

//   useEffect(() => {
//     console.log("Component mounted");
//   }, []);

//   return (
//     <h1>Hello React</h1>
//   );
// }








//-------------- 4. The Three Ways to Use useEffect ---------------

//Case 1: Without dependency array

// const App = () => {

//   useEffect(()=>{
//     console.log("Effect execute!");
//   });

//   return (
//     <div>
//        <h1>Hello</h1>
//     </div>
//   )
// }

// export default App

//Case 2: Empty dependency array []

// const App = () => {

//   useEffect(()=> {
//     console.log("Effect executed");
//   }, [])

//   return (
//     <div>
//       <h1>Hello !</h1>
//     </div>
//   )
// }

// export default App

// Case 3: With a dependency

// const App = () => {

//   useEffect(()=>{
//     console.log("Count changed");
//   },[count]);

//   return (
//     <div>
//       <h1>Hello world</h1>
//     </div>
//   )
// }













// ------------------ 5. Practical Example — useEffect with useState ----------------

// const App = () => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Count:", count);
//   }, [count]);

//   return (
//     <div>
//       <h1>Count: {count}</h1>

//       <button onClick={() => setCount(count + 1)}>+</button>
//       <button onClick={()=> setCount(0)}>Reset</button>
//       <button onClick={()=>{ setCount(count-1)}}>-</button>
//     </div>
//   );
// };












// ------------------- 6. useEffect with API Fetching -------------------------

// const App = () => {

//   const [products, setProducts] = useState([]);

//   useEffect(()=>{

//     fetch("http://localhost:5000/api/products")
//     .then((response)=> response.json())
//     .then((data)=>{
//         setProducts(data.data);
//     })

//     .catch((error)=>{
//         console.log("Error:", error);
//     });

//   }, []);

//   return (
//     <div>
//       <h1>Product List</h1>

//       {products.map((product)=>(
//         <div key={product._id}>
//             <h2>{product.name}</h2>
//             <p>₹{product.price}</p>
//         </div>
//       ))}
//     </div>
//   );
// }









// ------------ 7. Understanding async/await with useEffect -------------

// const App = () => {

//     const [products, setProducts] = useState([]);

//     useEffect(()=>{
//         async function fetchProducts(){
//             try{
//                 const response = await fetch(
//                     "http://localhost:5000/api/products"
//                 );

//                 const data = await response.json();
//                 setProducts(data.data);
//             }

//             catch(error){
//                 console.log(error);
//             }
//             fetchProducts();
//         }
//     }, []);

//   return (
//     <div>
//       <h1>Products</h1>

//       {products.map((product)=>(
//         <h2 key={product._id}>{product.name}</h2>
//       ))}
//     </div>
//   )
// }






// ------------------- 8. Loading and Error States -----------------------

// const App = () => {

//     const [products, setProducts] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     useEffect(()=>{
//         async function fetchProducts(){

//             try {
//                 const response = await fetch(
//                     "http://localhost:5000/api/products"
//                 );

//                 if(!response.ok){
//                     throw new Error("Failed to fetch products");
//                 }

//                 const data = await response.json();
//                 setProducts(data.data);
//             }

//             catch(err){
//                 setError(err.message);
//             }

//             finally{
//                 setLoading(false);
//             }
//         }

//         fetchProducts();
//     }, []);

//     if(loading){
//         return <h1>Loading products.....</h1>;
//     }

//     if(error){
//         return <h2>Error: {error}</h2>;
//     }

//   return (
//     <div>
//       <h1>Product List</h1>

//       {products.map((product)=>(
//         <div key={product._id}>
//           <h2>{product.name}</h2>
//           <p>₹{product.price}</p>
//         </div>
//       ))}
//     </div>
//   )
// }






// ------------------- 9. Cleanup Function in useEffect -----------------------
// function App(){

//     useEffect(()=>{

//         const timer = setInterval(()=>{
//             console.log("Hello React");
//         }, 1000);

//         return ()=>{
//             clearInterval(timer);
//         };

//     }, []);

//     return <h1>Timer Example</h1>;
// }









// ------------------- 10. Another Example: Event Listener -----------------------

// function App() {

//     useEffect(()=>{

//         function handleResize(){
//             console.log("Window resized");
//         }

//         window.addEventListener("resize", handleResize);

//         return () =>{
//             window.removeEventListener("resize", handleResize);
//         };
//     }, []);

//     return <h1>Resize the browser window</h1>;
// }










//------------------------- Real-World mini project - Product Fetching App ----------------------------

// We'll build a small product listing application using an API.
// Project requirements

// 1. Fetch products using `useEffect`.
// 2. Store products using `useState`.
// 3. Display loading message.
// 4. Display an error if fetching fails.
// 5. Display products using `.map()`.
// 6. Show product name and price.
// 7. Use a unique `key`.


import ProductCard from "./components/ProductCard";

function App() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(()=>{
    
    async function getProducts(){
        try{
            
            const response = await fetch("https://dummyjson.com/todos");

            if(!response.ok){
                throw new Error("Unable to fetch the products.");
            }

            const result = await response.json();
            setProducts(result.todos);
        }

        catch(error){
            setError(error.message);
        }

        finally{
            setLoading(false);
        }
    }
    getProducts();
  }, []);

  if(loading){
    return <h2>Loading......</h2>;
  }

  if(error){
    return <h2>{error}</h2>;
  }

  return (
     <div>

        <h1>Our Products</h1>

        {products.map((product)=>(
            <ProductCard 
               key={product.id}
               product={product}
            />
        ))}
        
     </div>
  );
}

export default App;
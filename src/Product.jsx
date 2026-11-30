import Card from './Card';
import { useState,useEffect  } from 'react';
function Product() {

     const[product,setproduct]=useState([])
    useEffect(()=>{
   fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((products) => setproduct(products));
    },[])
  return (
    <>
     <div style={{display:"flex",gap:"15px",flexWrap:"wrap"}}>
   {
    product.map((n)=>{
      return <Card image={n.image} title={n.title} price={n.price}/>
    })
   }
   </div>
    </>
  )
}

export default Product
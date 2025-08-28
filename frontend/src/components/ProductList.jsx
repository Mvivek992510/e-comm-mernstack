
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';




const ProductList = () => {
   const [products, setProducts]= useState([]);

   useEffect(() => {
    getProducts();
   },[])

   const getProducts =async () => {
    let result = await fetch("http://localhost:5000/getProducts");
    result = await result.json();
    setProducts(result);

   }
   
   const deleteProduct =async (id)=> {
      let result = await fetch(`http://localhost:5000/deleteProduct/${id}`,{
         method: "Delete",
         headers: {
             "Content-Type": "application/json",
            authorization: `bearer ${JSON.parse(localStorage.getItem('token'))}` 
         }
      })
      result = await result.json()
      if(result)
      {
         getProducts();
      }
   }

  return (
    <div className='product-list'>
         <h3>PRODUCT LIST</h3>
         <ul>
            <li>s.no</li>
            <li>name</li>
            <li>price</li>
            <li>category</li>
            <li>Opretion</li>
         </ul>
         {
            products.map((item,index)=>
                <ul key={item._id}>
                    <li>{index+1}</li>
                    <li>{item.name}</li>
                    <li>{item.price}</li>
                    <li>{item.category}</li>
                    <li><button onClick={()=> deleteProduct(item._id)}>Delete</button></li>
                    <Link to={"/update/"+item._id}>update</Link>
                </ul>
            )
         }
    </div>
  )
}

export default ProductList
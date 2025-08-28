/* eslint-disable no-undef */
import React, { useState } from "react";
import { useNavigate} from "react-router-dom";

const UpdateProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setcategory] = useState("");
  const [company, setCompany] = useState("");
  const navigate = useNavigate();


  const updateProduct = async() => {
    console.log(name, price, category, company);
    let result= await fetch(`http://localhost:5000/updateProduct/${id}`,{
            method: "PUT",
      body: JSON.stringify({ name,price,category,company}),
      headers:{
        "Content-Type":"application/json"
      }
    });
    
    result = await result.json();
    console.log(result);

    navigate("/");
  }

  return (
    <div className="product">
      <h1>Update Product</h1>
      <input
        type="text"
        placeholder="enter product name"
        className="inputBox"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <input
        type="text"
        placeholder="enter product price"
        className="inputBox"
        value={price}
        onChange={(e) => {
          setPrice(e.target.value);
        }}
      />
      <input
        type="text"
        placeholder="enter product category"
        className="inputBox"
        value={category}
        onChange={(e) => {
          setcategory(e.target.value);
        }}
      />
      <input
        type="text"
        placeholder="enter product company"
        className="inputBox"
        value={company}
        onChange={(e) => {
          setCompany(e.target.value);
        }}
      />
      <button onClick={updateProduct} className="appButton">
        Add Product
      </button>
    </div>
  );
};

export default UpdateProduct;

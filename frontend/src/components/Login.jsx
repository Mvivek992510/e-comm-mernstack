/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("user");
    if (auth) {
      navigate("/");
    }
  }, []); 

  const handleLogin = async () => {
    let result = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    result = await result.json();
    console.log(result);

    
      localStorage.setItem("user", JSON.stringify(result));
      navigate("/");
   
  };

  return (
    <div className="login-container">
      <h1>LOGIN PAGE</h1>
      <input
        type="text"
        className="input-box"
        placeholder="enter email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
      />

      <input
        className="input-box"
        type="password"
        placeholder="enter password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
      />

      <button onClick={handleLogin} className="submit-button" type="button">
        Submit
      </button>
    </div>
  );
};

export default Login;
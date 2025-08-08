import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage(){
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({email:"", password:""});
  const navigate = useNavigate();
  const [err, setErr] = useState("");

  const handle = async (e) => {
    e.preventDefault();
    try {
      login(form);
      navigate("/jobs");
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form className="form" onSubmit={handle}>
        <div className="row">
          <label>Email</label>
          <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
        </div>
        <div className="row">
          <label>Password</label>
          <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
        </div>
        {err && <p style={{color:"red"}}>{err}</p>}
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}

import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function SignupPage(){
  const { signup } = useContext(AuthContext);
  const [form, setForm] = useState({username:"",email:"",password:""});
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handle = (e) => {
    e.preventDefault();
    try {
      signup(form);
      navigate("/jobs");
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="container">
      <h2>Signup</h2>
      <form className="form" onSubmit={handle}>
        <div className="row">
          <label>Username</label>
          <input value={form.username} onChange={e=>setForm({...form,username:e.target.value})} required />
        </div>
        <div className="row">
          <label>Email</label>
          <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
        </div>
        <div className="row">
          <label>Password</label>
          <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
        </div>
        {err && <p style={{color:"red"}}>{err}</p>}
        <button className="btn" type="submit">Create account</button>
      </form>
    </div>
  );
}

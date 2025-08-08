import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const STORAGE = "jobportal_posted";

export default function PostJobPage(){
  const [form, setForm] = useState({title:"",company:"",location:"",type:"Full-time",salary:"",description:"",skills:""});
  const navigate = useNavigate();

  function handleChange(e){ setForm(prev=>({ ...prev, [e.target.name]: e.target.value })); }

  function handleSubmit(e){
    e.preventDefault();
    const all = JSON.parse(localStorage.getItem(STORAGE) || "[]");
    const newJob = { ...form, id: Date.now().toString(), skills: form.skills.split(",").map(s=>s.trim()) };
    all.unshift(newJob);
    localStorage.setItem(STORAGE, JSON.stringify(all));
    alert("Job posted (local demo).");
    navigate("/jobs");
  }

  return (
    <div className="container">
      <h2>Post a Job</h2>
      <form className="form" onSubmit={handleSubmit}>
        <div className="row">
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} required />
        </div>
        <div className="row">
          <label>Company</label>
          <input name="company" value={form.company} onChange={handleChange} required />
        </div>
        <div className="row">
          <label>Location</label>
          <input name="location" value={form.location} onChange={handleChange} />
        </div>
        <div className="row">
          <label>Type</label>
          <select name="type" value={form.type} onChange={handleChange}>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Remote</option>
          </select>
        </div>
        <div className="row">
          <label>Salary</label>
          <input name="salary" value={form.salary} onChange={handleChange} />
        </div>
        <div className="row">
          <label>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} />
        </div>
        <div className="row">
          <label>Skills (comma separated)</label>
          <input name="skills" value={form.skills} onChange={handleChange} />
        </div>
        <button className="btn" type="submit">Post Job</button>
      </form>
    </div>
  );
}

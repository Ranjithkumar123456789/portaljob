import React, { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import jobsData from "../data/jobs";
import { AuthContext } from "../context/AuthContext";

export default function ApplyJobPage(){
  const { id } = useParams();
  const job = jobsData.find(j => j.id === id);
  const { user } = useContext(AuthContext);
  const [cover, setCover] = useState("");
  const navigate = useNavigate();

  if (!job) return <div className="container">Job not found.</div>;

  function submit(e){
    e.preventDefault();
    // for demo: save applications locally
    const key = "jobportal_applications";
    const apps = JSON.parse(localStorage.getItem(key) || "[]");
    apps.push({ id: Date.now().toString(), jobId: job.id, userId: user.id, cover, createdAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(apps));
    alert("Application submitted (demo).");
    navigate("/jobs");
  }

  return (
    <div className="container">
      <div className="card">
        <h3>Apply to: {job.title} @ {job.company}</h3>
        <p className="meta">Applying as <strong>{user.username}</strong> ({user.email})</p>
        <form className="form" onSubmit={submit}>
          <div className="row">
            <label>Cover Letter</label>
            <textarea value={cover} onChange={e=>setCover(e.target.value)} required />
          </div>
          <button className="btn" type="submit">Send Application</button>
        </form>
      </div>
    </div>
  );
}

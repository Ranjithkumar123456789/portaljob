import React from "react";
import { useParams, Link } from "react-router-dom";
import jobsData from "../data/jobs";

export default function JobDetailsPage(){
  const { id } = useParams();
  const job = jobsData.find(j => j.id === id);
  if (!job) return <div className="container"><p>Job not found</p></div>;

  return (
    <div className="container">
      <div className="card">
        <h2>{job.title}</h2>
        <div className="meta">
          <small>{job.company}</small>
          <small>• {job.location}</small>
          <small>• {job.type}</small>
        </div>
        <p style={{marginTop:12}}>{job.description}</p>
        <p style={{marginTop:12}}><strong>Skills:</strong> {job.skills.join(", ")}</p>
        <div style={{marginTop:14}}>
          <Link to={`/apply/${job.id}`} className="btn">Apply Now</Link>
        </div>
      </div>
    </div>
  );
}

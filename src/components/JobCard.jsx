import React from "react";
import { Link } from "react-router-dom";

export default function JobCard({ job, onBookmark, bookmarked }) {
  return (
    <div className="card">
      <h3>{job.title}</h3>
      <div className="meta">
        <small>{job.company}</small>
        <small>• {job.location}</small>
        <small>• {job.type}</small>
      </div>
      <p style={{marginTop:8}}>{job.description.slice(0,120)}...</p>
      <div style={{marginTop:12, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <Link to={`/jobs/${job.id}`} className="btn">View</Link>
        <div>
          <button className="btn ghost" onClick={() => onBookmark(job)}>
            {bookmarked ? "Bookmarked" : "Bookmark"}
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import jobsData from "../data/jobs";
import JobCard from "../components/JobCard";

const BOOKMARK_KEY = "jobportal_bookmarks";

export default function JobsPage(){
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [jobs, setJobs] = useState([]);
  const [bookmarks, setBookmarks] = useState(() => {
    const raw = localStorage.getItem(BOOKMARK_KEY);
    return raw ? JSON.parse(raw) : [];
  });

  useEffect(()=> setJobs(jobsData), []);

  const filtered = jobs.filter(j=>{
    return (
      j.title.toLowerCase().includes(q.toLowerCase())
      && (type ? j.type === type : true)
    );
  });

  function toggleBookmark(job){
    const exists = bookmarks.find(b => b.id === job.id);
    let next;
    if (exists) next = bookmarks.filter(b=>b.id!==job.id);
    else next = [...bookmarks, job];
    setBookmarks(next);
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
  }

  return (
    <div className="container">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <h2>Jobs</h2>
      </div>
      <div className="controls">
        <input placeholder="Search by title..." value={q} onChange={e=>setQ(e.target.value)} />
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option value="">All types</option>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Remote</option>
        </select>
      </div>

      <div className="jobs-grid">
        {filtered.map(job => (
          <JobCard
            key={job.id}
            job={job}
            onBookmark={toggleBookmark}
            bookmarked={!!bookmarks.find(b=>b.id===job.id)}
          />
        ))}
      </div>

      <div className="header" style={{marginTop:20}}>
        <h3>Bookmarks</h3>
        {bookmarks.length === 0 ? <p style={{color:"#666"}}>No bookmarks yet</p> :
          <div className="jobs-grid" style={{marginTop:10}}>
            {bookmarks.map(b => (
              <div key={b.id} className="card">
                <h4>{b.title}</h4>
                <small>{b.company} • {b.location}</small>
                <div style={{marginTop:8}}>
                  <a href={`/jobs/${b.id}`} className="btn">View</a>
                </div>
              </div>
            ))}
          </div>
        }
      </div>
    </div>
  );
}

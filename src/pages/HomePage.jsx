import React from "react";
import { Link } from "react-router-dom";

export default function HomePage(){
  return (
    <div className="container">
      <div className="header hero">
        <div>
          <h1>Find your next job</h1>
          <p>Search thousands of remote and local jobs. Built with React + Context + plain CSS.</p>
          <div style={{marginTop:12}}>
            <Link to="/jobs" className="btn">Browse Jobs</Link>
          </div>
        </div>
        <div>
          {/* simple illustration placeholder */}
          <div style={{width:200,height:120,background:"#f1f5f9",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",color:"#94a3b8"}}>
            Job List Preview
          </div>
        </div>
      </div>
    </div>
  );
}

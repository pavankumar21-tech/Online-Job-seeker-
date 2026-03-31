import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';
export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [applications, setApplications] = useState([]);
  const [myJobs, setMyJobs] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) { navigate('/login'); return; }
    const u = JSON.parse(stored); setUser(u);
    if (u.role==='ROLE_JOBSEEKER') API.get('/applications/my-applications').then(r=>setApplications(r.data)).catch(()=>{});
    if (u.role==='ROLE_EMPLOYER') API.get('/jobs/my-jobs').then(r=>setMyJobs(r.data)).catch(()=>{});
  }, [navigate]);
  const logout = () => { localStorage.clear(); navigate('/login'); };
  const statusColor = s => ({APPLIED:'#3498db',REVIEWING:'#f39c12',SHORTLISTED:'#9b59b6',HIRED:'#27ae60',REJECTED:'#e74c3c'}[s]||'#95a5a6');
  if (!user) return <p>Loading...</p>;
  return (
    <div style={{minHeight:'100vh',background:'#f0f4f8'}}>
      <div style={{background:'#2c3e50',padding:'15px 30px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2 style={{margin:0,color:'white'}}>Job Portal</h2>
        <div>
          <Link to="/jobs" style={{color:'white',marginRight:'20px',textDecoration:'none'}}>Browse Jobs</Link>
          <button onClick={logout} style={{padding:'8px 16px',background:'#e74c3c',color:'white',border:'none',borderRadius:'4px',cursor:'pointer'}}>Logout</button>
        </div>
      </div>
      <div style={{maxWidth:'900px',margin:'30px auto',padding:'0 20px'}}>
        <div style={{background:'white',padding:'25px',borderRadius:'8px',boxShadow:'0 2px 8px rgba(0,0,0,0.08)',marginBottom:'25px'}}>
          <h2>Welcome, {user.fullName}! ??</h2>
          <p>Role: <strong>{user.role==='ROLE_JOBSEEKER'?'Job Seeker':'Employer'}</strong> | Email: {user.email}</p>
        </div>
        {user.role==='ROLE_JOBSEEKER' && (
          <div style={{background:'white',padding:'25px',borderRadius:'8px',boxShadow:'0 2px 8px rgba(0,0,0,0.08)'}}>
            <h3>My Applications ({applications.length})</h3>
            {applications.length===0 ? <p>No applications yet. <Link to="/jobs">Browse jobs</Link> to apply!</p> :
              applications.map(app=>(
                <div key={app.id} style={{border:'1px solid #eee',borderRadius:'6px',padding:'15px',marginBottom:'12px'}}>
                  <h4>{app.job.title} @ {app.job.companyName}</h4>
                  <p>Location: {app.job.location}</p>
                  <p>Status: <span style={{background:statusColor(app.status),color:'white',padding:'3px 10px',borderRadius:'12px',fontSize:'12px'}}>{app.status}</span></p>
                </div>
              ))
            }
          </div>
        )}
        {user.role==='ROLE_EMPLOYER' && (
          <div style={{background:'white',padding:'25px',borderRadius:'8px',boxShadow:'0 2px 8px rgba(0,0,0,0.08)'}}>
            <h3>My Job Postings ({myJobs.length})</h3>
            <Link to="/jobs" style={{display:'inline-block',padding:'10px 20px',background:'#27ae60',color:'white',borderRadius:'4px',textDecoration:'none',marginBottom:'15px'}}>+ Post New Job</Link>
            {myJobs.map(job=>(
              <div key={job.id} style={{border:'1px solid #eee',borderRadius:'6px',padding:'15px',marginBottom:'12px'}}>
                <h4>{job.title}</h4>
                <p>{job.companyName} | {job.location} | {job.jobType} | Openings: {job.openings}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

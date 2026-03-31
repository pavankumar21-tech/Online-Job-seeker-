import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';
export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [jobForm, setJobForm] = useState({title:'',description:'',companyName:'',location:'',jobType:'FULL_TIME',salaryMin:'',salaryMax:'',experienceRequired:0,skillsRequired:'',openings:1});
  const navigate = useNavigate();
  useEffect(()=>{ const u=localStorage.getItem('user'); if(!u){navigate('/login');return;} setUser(JSON.parse(u)); loadJobs(); },[navigate]);
  const loadJobs = () => API.get('/jobs/all').then(r=>setJobs(r.data)).catch(()=>{});
  const searchJobs = () => { if(!keyword.trim()){loadJobs();return;} API.get('/jobs/search?keyword='+keyword).then(r=>setJobs(r.data)).catch(()=>{}); };
  const applyJob = (jobId) => {
    API.post('/applications/apply',{jobId,coverLetter:'I am interested in this position.'})
      .then(()=>{setMessage('Applied successfully!');setTimeout(()=>setMessage(''),3000);})
      .catch(err=>{setMessage(err.response?.data||'Already applied or error');setTimeout(()=>setMessage(''),3000);});
  };
  const postJob = () => {
    API.post('/jobs/post',jobForm).then(()=>{setMessage('Job posted!');setShowForm(false);loadJobs();setTimeout(()=>setMessage(''),3000);})
      .catch(err=>setMessage(err.response?.data||'Failed'));
  };
  const logout = () => { localStorage.clear(); navigate('/login'); };
  const inp = {width:'100%',padding:'10px',margin:'6px 0',border:'1px solid #ddd',borderRadius:'4px',boxSizing:'border-box'};
  return (
    <div style={{minHeight:'100vh',background:'#f0f4f8'}}>
      <div style={{background:'#2c3e50',padding:'15px 30px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2 style={{margin:0,color:'white'}}>Job Portal</h2>
        <div>
          <Link to="/dashboard" style={{color:'white',marginRight:'20px',textDecoration:'none'}}>Dashboard</Link>
          <button onClick={logout} style={{padding:'8px 16px',background:'#e74c3c',color:'white',border:'none',borderRadius:'4px',cursor:'pointer'}}>Logout</button>
        </div>
      </div>
      <div style={{maxWidth:'900px',margin:'30px auto',padding:'0 20px'}}>
        {message && <div style={{background:'#d4edda',color:'#155724',padding:'12px 20px',borderRadius:'6px',marginBottom:'15px'}}>{message}</div>}
        <div style={{display:'flex',gap:'10px',marginBottom:'20px'}}>
          <input style={{flex:1,padding:'12px',border:'1px solid #ddd',borderRadius:'4px'}} placeholder="Search jobs..." value={keyword} onChange={e=>setKeyword(e.target.value)} onKeyDown={e=>e.key==='Enter'&&searchJobs()} />
          <button onClick={searchJobs} style={{padding:'12px 24px',background:'#3498db',color:'white',border:'none',borderRadius:'4px',cursor:'pointer'}}>Search</button>
          <button onClick={()=>{setKeyword('');loadJobs();}} style={{padding:'12px 16px',background:'#95a5a6',color:'white',border:'none',borderRadius:'4px',cursor:'pointer'}}>Reset</button>
        </div>
        {user?.role==='ROLE_EMPLOYER' && (
          <button onClick={()=>setShowForm(!showForm)} style={{padding:'10px 20px',background:'#27ae60',color:'white',border:'none',borderRadius:'4px',cursor:'pointer',marginBottom:'20px'}}>{showForm?'Cancel':'+ Post New Job'}</button>
        )}
        {showForm && (
          <div style={{background:'white',padding:'25px',borderRadius:'8px',boxShadow:'0 2px 8px rgba(0,0,0,0.08)',marginBottom:'25px'}}>
            <h3>Post a New Job</h3>
            {['title','companyName','location','skillsRequired'].map(f=>(
              <input key={f} style={inp} name={f} placeholder={f} value={jobForm[f]} onChange={e=>setJobForm({...jobForm,[e.target.name]:e.target.value})} />
            ))}
            <select style={inp} name="jobType" value={jobForm.jobType} onChange={e=>setJobForm({...jobForm,jobType:e.target.value})}>
              <option value="FULL_TIME">Full Time</option><option value="PART_TIME">Part Time</option>
              <option value="CONTRACT">Contract</option><option value="INTERNSHIP">Internship</option><option value="REMOTE">Remote</option>
            </select>
            <input style={inp} name="salaryMin" placeholder="Min Salary" type="number" value={jobForm.salaryMin} onChange={e=>setJobForm({...jobForm,salaryMin:e.target.value})} />
            <input style={inp} name="salaryMax" placeholder="Max Salary" type="number" value={jobForm.salaryMax} onChange={e=>setJobForm({...jobForm,salaryMax:e.target.value})} />
            <input style={inp} name="openings" placeholder="Openings" type="number" value={jobForm.openings} onChange={e=>setJobForm({...jobForm,openings:e.target.value})} />
            <textarea style={{...inp,height:'80px'}} placeholder="Job Description" value={jobForm.description} onChange={e=>setJobForm({...jobForm,description:e.target.value})} />
            <button onClick={postJob} style={{padding:'12px 24px',background:'#2c3e50',color:'white',border:'none',borderRadius:'4px',cursor:'pointer',marginTop:'10px'}}>Submit Job</button>
          </div>
        )}
        <h3>Available Jobs ({jobs.length})</h3>
        {jobs.length===0 ? <div style={{background:'white',padding:'30px',borderRadius:'8px',textAlign:'center',color:'#888'}}><p>No jobs found.</p></div> :
          jobs.map(job=>(
            <div key={job.id} style={{background:'white',padding:'20px',borderRadius:'8px',boxShadow:'0 2px 8px rgba(0,0,0,0.08)',marginBottom:'15px'}}>
              <h3 style={{margin:'0 0 5px',color:'#2c3e50'}}>{job.title}</h3>
              <p style={{margin:'0 0 5px',color:'#3498db',fontWeight:'bold'}}>{job.companyName}</p>
              <p style={{color:'#666'}}>?? {job.location} | ?? {job.jobType} | ?? {job.experienceRequired} yrs</p>
              {job.salaryMin && <p style={{color:'#27ae60'}}>?? {job.salaryMin} - {job.salaryMax} / year</p>}
              <p style={{color:'#555',fontSize:'14px'}}>{job.description?.substring(0,150)}...</p>
              {user?.role==='ROLE_JOBSEEKER' && <button onClick={()=>applyJob(job.id)} style={{marginTop:'10px',padding:'10px 24px',background:'#3498db',color:'white',border:'none',borderRadius:'4px',cursor:'pointer',fontWeight:'bold'}}>Apply Now</button>}
            </div>
          ))
        }
      </div>
    </div>
  );
}

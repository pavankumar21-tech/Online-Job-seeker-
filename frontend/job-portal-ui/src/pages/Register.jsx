import React, { useState } from 'react';
import API from '../api';
import { useNavigate, Link } from 'react-router-dom';
export default function Register() {
  const [form, setForm] = useState({fullName:'',email:'',password:'',phone:'',role:'ROLE_JOBSEEKER'});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const handleChange = e => setForm({...form,[e.target.name]:e.target.value});
  const handleRegister = async (e) => {
    e.preventDefault(); setError(''); setMessage('');
    try {
      await API.post('/auth/register', form);
      setMessage('Registered! Redirecting...');
      setTimeout(()=>navigate('/login'),1500);
    } catch(err) { setError(err.response?.data||'Registration failed'); }
  };
  const s = {width:'100%',padding:'12px',margin:'8px 0',border:'1px solid #ddd',borderRadius:'4px',boxSizing:'border-box'};
  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',minHeight:'100vh',background:'#f0f4f8'}}>
      <div style={{background:'white',padding:'40px',borderRadius:'8px',boxShadow:'0 2px 10px rgba(0,0,0,0.1)',width:'400px'}}>
        <h2 style={{textAlign:'center',color:'#2c3e50',marginBottom:'25px'}}>Create Account</h2>
        {error && <p style={{color:'red',textAlign:'center'}}>{error}</p>}
        {message && <p style={{color:'green',textAlign:'center'}}>{message}</p>}
        <form onSubmit={handleRegister}>
          <input style={s} name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} required />
          <input style={s} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input style={s} name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <input style={s} name="phone" placeholder="Phone (optional)" value={form.phone} onChange={handleChange} />
          <select style={s} name="role" value={form.role} onChange={handleChange}>
            <option value="ROLE_JOBSEEKER">Job Seeker</option>
            <option value="ROLE_EMPLOYER">Employer</option>
          </select>
          <button style={{width:'100%',padding:'12px',background:'#27ae60',color:'white',border:'none',borderRadius:'4px',fontSize:'16px',cursor:'pointer',marginTop:'10px'}} type="submit">Register</button>
        </form>
        <p style={{marginTop:'15px',textAlign:'center'}}>Have account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

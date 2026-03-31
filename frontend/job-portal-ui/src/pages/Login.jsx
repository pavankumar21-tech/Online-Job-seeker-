import React, { useState } from 'react';
import API from '../api';
import { useNavigate, Link } from 'react-router-dom';
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault(); setError('');
    try {
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data));
      navigate('/dashboard');
    } catch { setError('Invalid email or password'); }
  };
  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',minHeight:'100vh',background:'#f0f4f8'}}>
      <div style={{background:'white',padding:'40px',borderRadius:'8px',boxShadow:'0 2px 10px rgba(0,0,0,0.1)',width:'380px'}}>
        <h2 style={{textAlign:'center',color:'#2c3e50',marginBottom:'25px'}}>Job Portal Login</h2>
        {error && <p style={{color:'red',textAlign:'center'}}>{error}</p>}
        <form onSubmit={handleLogin}>
          <input style={{width:'100%',padding:'12px',margin:'8px 0',border:'1px solid #ddd',borderRadius:'4px',boxSizing:'border-box'}} type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input style={{width:'100%',padding:'12px',margin:'8px 0',border:'1px solid #ddd',borderRadius:'4px',boxSizing:'border-box'}} type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
          <button style={{width:'100%',padding:'12px',background:'#3498db',color:'white',border:'none',borderRadius:'4px',fontSize:'16px',cursor:'pointer',marginTop:'10px'}} type="submit">Login</button>
        </form>
        <p style={{marginTop:'15px',textAlign:'center'}}>No account? <Link to="/register">Register here</Link></p>
      </div>
    </div>
  );
}

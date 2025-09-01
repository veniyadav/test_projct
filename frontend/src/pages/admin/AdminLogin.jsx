import React, { useState, useContext } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../store/AuthContext';

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('Admin@123');
  const nav = useNavigate();
  const { setUser, fetchCurrent } = useContext(AuthContext);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      // backend returns user; but to be safe fetch current
      await fetchCurrent();
      nav('/admin/dashboard');
    } catch (err) {
      alert(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="card card-outline card-primary">
          <div className="card-header text-center">
            <b>Admin</b> Login
          </div>
          <div className="card-body">
            <form onSubmit={submit}>
              <div className="input-group mb-3">
                <input className="form-control" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
              </div>
              <div className="input-group mb-3">
                <input className="form-control" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
              </div>
              <button className="btn btn-primary btn-block">Sign In</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

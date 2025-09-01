import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'user' });

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert('Cannot fetch users');
    }
  };

  useEffect(()=>{ fetchUsers(); }, []);

  const createUser = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/users', form);
      setForm({ name:'', email:'', password:'', role:'user' });
      fetchUsers();
    } catch (err) {
      alert(err?.response?.data?.message || 'Create failed');
    }
  };

  const del = async (id) => {
    if (!confirm('Delete user?')) return;
    await api.delete(`/admin/users/${id}`);
    fetchUsers();
  };

  return (
    <div className="content-wrapper p-3">
      <h4>Users</h4>
      <form onSubmit={createUser} className="mb-3">
        <div className="row">
          <div className="col"><input className="form-control" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></div>
          <div className="col"><input className="form-control" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></div>
          <div className="col"><input className="form-control" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/></div>
          <div className="col">
            <select className="form-control" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
              <option value="user">user</option>
              
            </select>
          </div>
          <div className="col"><button className="btn btn-success">Create</button></div>
        </div>
      </form>

      <table className="table table-striped">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr></thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={()=>del(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

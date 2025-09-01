import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../store/AuthContext';

export default function AdminDashboard() {
  const { user, logout } = useContext(AuthContext);
  return (
    <div className="wrapper">
      <nav className="main-header navbar navbar-expand navbar-white navbar-light">
        <ul className="navbar-nav">
          <li className="nav-item"><Link className="nav-link" to="/admin/users">Users</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/admin/products">Products</Link></li>
        </ul>
        <ul className="navbar-nav ml-auto">
          <li className="nav-item"><span className="nav-link">Hi, {user?.name || user?.email}</span></li>
          <li className="nav-item"><button className="btn btn-sm btn-danger" onClick={logout}>Logout</button></li>
        </ul>
      </nav>
      <div className="content-wrapper p-3">
        <h3>Admin Dashboard</h3>
        <p>Use the links to manage users and products.</p>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Link } from 'react-router-dom';

export default function StoreHome(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ api.get('/products').then(r=>setProducts(r.data)).catch(()=>{}); }, []);
  return (
    <div className="container mt-4">
      <h3>Products</h3>
      <div className="row">
        {products.map(p=>(
          <div key={p._id} className="col-md-3 mb-3">
            <div className="card">
              {p.thumbnail && <img src={`http://localhost:5000${p.thumbnail}`} className="card-img-top" alt={p.title} />}
              <div className="card-body">
                <h5 className="card-title">{p.title}</h5>
                <p>₹{p.price}</p>
                <Link className="btn btn-primary" to={`/product/${p._id}`}>View</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';

export default function ProductDetail(){
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);
  const nav = useNavigate();

  useEffect(()=>{ api.get(`/products/${id}`).then(r=>setP(r.data)).catch(()=>{}); }, [id]);

  const buy = async () => {
    try {
      // create order
      const res = await api.post('/orders', { items:[{ product: id, quantity: qty }]});
      alert('Order created');
      nav('/');
    } catch (err) {
      alert(err?.response?.data?.message || 'Order failed. Please login.');
    }
  };

  if(!p) return <div>Loading...</div>;
  return (
    <div className="container mt-3">
      <div className="row">
        <div className="col-md-4">
          {p.thumbnail && <img src={`http://localhost:5000${p.thumbnail}`} className="img-fluid" />}
        </div>
        <div className="col-md-8">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <p>Price: ₹{p.price}</p>
          <div className="mb-2">
            <input type="number" value={qty} min="1" onChange={e=>setQty(e.target.value)} className="form-control w-25" />
          </div>
          <button className="btn btn-success" onClick={buy}>Buy Now</button>
        </div>
      </div>
    </div>
  );
}

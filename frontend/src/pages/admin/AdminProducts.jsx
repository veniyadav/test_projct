// src/pages/admin/AdminProducts.jsx
import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const UNIT_SUBUNITS = {
  weight: ['kg','g'],
  volume: ['l','ml'],
  height: ['m','cm']
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    title:'', description:'', category:'', subcategory:'', price:'', unit:'weight', subunit:'kg'
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [images, setImages] = useState([]);

  const fetch = async ()=> {
    const res = await api.get('/products');
    setProducts(res.data);
  };
  useEffect(()=>{ fetch(); }, []);

  const onCreate = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k,v]) => fd.append(k, v));
      if (thumbnail) fd.append('thumbnail', thumbnail);
      for(let i=0;i<images.length;i++) fd.append('images', images[i]);
      await api.post('/products', fd, { headers: { 'Content-Type': 'multipart/form-data' }});
      setForm({title:'',description:'',category:'',subcategory:'',price:'',unit:'weight',subunit:'kg'});
      setThumbnail(null); setImages([]);
      fetch();
    } catch (err) { alert(err?.response?.data?.message || 'Error'); }
  };

  const del = async (id) => {
    if(!confirm('Delete product?')) return;
    await api.delete(`/products/${id}`);
    fetch();
  };

  return (
    <div className="content-wrapper p-3">
      <h4>Products</h4>
      <form onSubmit={onCreate} className="mb-4">
        <div className="row g-2">
          <div className="col"><input className="form-control" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required/></div>
          <div className="col"><input className="form-control" placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required/></div>
          <div className="col">
            <select className="form-control" value={form.unit} onChange={e=>setForm({...form,unit:e.target.value, subunit: UNIT_SUBUNITS[e.target.value][0]})}>
              <option value="weight">Weight</option>
              <option value="volume">Volume</option>
              <option value="height">Height</option>
            </select>
          </div>
          <div className="col">
            <select className="form-control" value={form.subunit} onChange={e=>setForm({...form,subunit:e.target.value})}>
              {UNIT_SUBUNITS[form.unit].map(s=> <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="row g-2 mt-2">
          <div className="col"><input className="form-control" placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/></div>
          <div className="col"><input className="form-control" placeholder="Subcategory" value={form.subcategory} onChange={e=>setForm({...form,subcategory:e.target.value})}/></div>
          <div className="col"><input type="file" onChange={e=>setThumbnail(e.target.files[0])} /></div>
          <div className="col"><input type="file" multiple onChange={e=>setImages(e.target.files)} /></div>
          <div className="col"><button className="btn btn-success">Create Product</button></div>
        </div>
      </form>

      <table className="table table-bordered">
        <thead><tr><th>Title</th><th>Price</th><th>Unit</th><th>Images</th><th>Action</th></tr></thead>
        <tbody>
          {products.map(p=>(
            <tr key={p._id}>
              <td>{p.title}</td>
              <td>{p.price}</td>
              <td>{p.unit} ({p.subunit})</td>
              <td>
                {p.thumbnail && <img src={`http://localhost:5000${p.thumbnail}`} width="60" />}
                {p.images?.map((im,i)=><img key={i} src={`http://localhost:5000${im}`} width="60" style={{marginLeft:8}}/>)}
              </td>
              <td><button className="btn btn-danger btn-sm" onClick={()=>del(p._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

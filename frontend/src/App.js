import React, {useState, useEffect} from 'react';
import axios from 'axios';

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({id:null, name:'', roll_no:'', marks_math:0, marks_science:0, marks_english:0});

  async function load() {
    const res = await axios.get('http://localhost:5000/api/students');
    setStudents(res.data);
  }

  useEffect(()=>{ load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if(form.id){
      await axios.put(`http://localhost:5000/api/students/${form.id}`, form);
    } else {
      await axios.post('http://localhost:5000/api/students', form);
    }
    setForm({id:null, name:'', roll_no:'', marks_math:0, marks_science:0, marks_english:0});
    load();
  }

  async function handleDelete(id) {
    if(window.confirm("Delete panna ok va?")){
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      load();
    }
  }

  function handleEdit(student){
    setForm(student);
  }

  return (
    <div style={{padding:20}}>
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit} style={{marginBottom:20}}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <input placeholder="Roll No" value={form.roll_no} onChange={e=>setForm({...form,roll_no:e.target.value})} required />
        <input type="number" placeholder="Math" value={form.marks_math} onChange={e=>setForm({...form,marks_math:+e.target.value})} />
        <input type="number" placeholder="Science" value={form.marks_science} onChange={e=>setForm({...form,marks_science:+e.target.value})} />
        <input type="number" placeholder="English" value={form.marks_english} onChange={e=>setForm({...form,marks_english:+e.target.value})} />
        <button type="submit">{form.id ? "Update" : "Add"}</button>
        {form.id && <button type="button" onClick={()=>setForm({id:null, name:'', roll_no:'', marks_math:0, marks_science:0, marks_english:0})}>Cancel</button>}
      </form>

      <h2>All Students</h2>
      <table border="1" cellPadding="5" style={{width:"100%",borderCollapse:"collapse"}}>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Roll</th><th>Total</th><th>Grade</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {students.map(s=>(
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.roll_no}</td>
              <td>{s.total}</td>
              <td>{s.grade}</td>
              <td>
                <button onClick={()=>handleEdit(s)}>Edit</button>
                <button onClick={()=>handleDelete(s.id)} style={{marginLeft:5}}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

import React, {useEffect, useState} from 'react';
import TaskForm from './TaskForm';


const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';


export default function TaskList(){
const [tasks, setTasks] = useState([]);
const [editing, setEditing] = useState(null);


useEffect(()=>{ fetchTasks() }, []);


async function fetchTasks(){
const res = await fetch(`${API_BASE}/tasks`);
const data = await res.json();
setTasks(data);
}


async function createTask(payload){
await fetch(`${API_BASE}/tasks`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)});
fetchTasks();
}


async function updateTask(id, payload){
await fetch(`${API_BASE}/tasks/${id}`, {method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)});
setEditing(null);
fetchTasks();
}


async function deleteTask(id){
if(!window.confirm('Delete task?')) return;
await fetch(`${API_BASE}/tasks/${id}`, {method:'DELETE'});
fetchTasks();
}


return (
<div>
<TaskForm onSubmit={createTask} />
<hr />
{tasks.length === 0 ? <div>No tasks</div> : (
<ul>
{tasks.map(t=> (
<li key={t.id} style={{marginBottom:10}}>
<strong>{t.title}</strong><br />
<small>{t.description}</small><br />
<button onClick={()=>setEditing(t)}>Edit</button>
<button onClick={()=>deleteTask(t.id)} style={{marginLeft:8}}>Delete</button>
{editing && editing.id === t.id && (
<TaskForm task={editing} onSubmit={(payload)=>updateTask(t.id, payload)} onCancel={()=>setEditing(null)} />
)}
</li>
))}
</ul>
)}
</div>
)
}
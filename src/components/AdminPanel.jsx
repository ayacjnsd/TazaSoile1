import { useState } from 'react';
export default function AdminPanel(){const [tasks,setTasks]=useState([]); const [newTask,setNewTask]=useState(''); const addTask=()=>{setTasks([...tasks,newTask]); setNewTask('');};
return <div><h2 className='text-2xl font-semibold mb-3'>Админ-панель</h2>
<input value={newTask} onChange={e=>setNewTask(e.target.value)} className='border p-2 mr-2' placeholder='Название задания'/>
<button onClick={addTask} className='bg-purple-500 text-white px-3 rounded'>Добавить</button>
<ul className='mt-3 list-disc pl-5'>{tasks.map((t,i)=><li key={i}>{t}</li>)}</ul></div>;}
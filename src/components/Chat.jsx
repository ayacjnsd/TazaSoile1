import { useState } from 'react';
export default function Chat({addPoints}) {
const [messages,setMessages]=useState([]);
const [input,setInput]=useState('');
const handleSend=()=>{
  const newMessages=[...messages,{role:'user',text:input}];
  setMessages(newMessages); setInput('');
  const reply=`Подсказка: "${input}" → пример на казахском.`;
  setMessages([...newMessages,{role:'assistant',text:reply}]);
  addPoints(5);
};
return <div><h2 className='text-2xl font-semibold mb-3'>ИИ чат на казахском</h2>
<div className='border p-3 h-64 overflow-y-auto bg-white rounded'>
{messages.map((m,i)=><p key={i} className={m.role==='user'?'text-blue-600':'text-green-700'}><b>{m.role}:</b> {m.text}</p>)}
</div>
<div className='mt-3 flex gap-2'>
<input value={input} onChange={e=>setInput(e.target.value)} placeholder='Напиши на казахском...' className='border p-2 flex-1'/>
<button onClick={handleSend} className='bg-blue-500 text-white px-3 rounded'>Отправить</button>
</div></div>;}
import { useState } from 'react';
const words=["СӘЛЕМ","АЛМА","КІТАП","ҮЙ"];
export default function WordleGame({addPoints}) {
const [target]=useState(words[Math.floor(Math.random()*words.length)]);
const [guess,setGuess]=useState('');
const [status,setStatus]=useState('');
const checkWord=()=>{if(guess.toUpperCase()===target){setStatus('✅ Верно!'); addPoints(10);} else {setStatus('❌ Неправильно. Попробуй ещё!');}};
return <div><h2 className='text-2xl font-semibold mb-3'>Wordle на казахском</h2>
<input value={guess} onChange={e=>setGuess(e.target.value)} className='border p-2 mr-2' placeholder='Введи слово'/>
<button onClick={checkWord} className='bg-green-500 text-white px-3 rounded'>Проверить</button>
<p className='mt-2'>{status}</p></div>;}
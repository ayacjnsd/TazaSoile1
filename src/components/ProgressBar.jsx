export default function ProgressBar({points}){
const level=Math.floor(points/20)+1; const progress=points%20*5;
return <div className='mb-4'><p className='font-semibold mb-1'>Уровень: {level}</p>
<div className='w-full bg-gray-300 h-4 rounded'><div className='h-4 bg-blue-500 rounded' style={{width:progress+'%'}}></div></div></div>;}
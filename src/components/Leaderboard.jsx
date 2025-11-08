const users=[{name:'Aruzhan',points:90},{name:'Dias',points:75},{name:'User1 (Вы)',points:60},{name:'Ali',points:45}];
export default function Leaderboard(){return <div><h2 className='text-2xl font-semibold mb-3'>Рейтинг пользователей</h2>
<table className='bg-white rounded shadow w-full'><thead><tr className='bg-gray-200 text-left'><th className='p-2'>Имя</th><th className='p-2'>Очки</th></tr></thead>
<tbody>{users.map((u,i)=><tr key={i}><td className='border p-2'>{u.name}</td><td className='border p-2'>{u.points}</td></tr>)}</tbody></table></div>;}
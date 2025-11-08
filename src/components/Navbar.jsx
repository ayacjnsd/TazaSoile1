export default function Navbar({setPage}) {
return <nav className='bg-blue-500 text-white p-3 flex gap-4'>
  <button onClick={()=>setPage('chat')}>Chat</button>
  <button onClick={()=>setPage('wordle')}>Wordle</button>
  <button onClick={()=>setPage('video')}>Lessons</button>
  <button onClick={()=>setPage('leaderboard')}>Leaderboard</button>
  <button onClick={()=>setPage('admin')}>Admin</button>
</nav>;}
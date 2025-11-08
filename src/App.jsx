import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Chat from './components/Chat';
import WordleGame from './components/WordleGame';
import VideoLesson from './components/VideoLesson';
import Leaderboard from './components/Leaderboard';
import AdminPanel from './components/AdminPanel';
import ProgressBar from './components/ProgressBar';
export default function App() {
  const [user, setUser] = useState(null);
  const [points, setPoints] = useState(0);
  const [page, setPage] = useState('login');
  const addPoints = (amount) => { setPoints(points + amount); toast.success('+'+amount+' очков!'); };
  if(!user) return <Login onLogin={setUser}/>;
  return (
    <div className='min-h-screen bg-gray-100 text-gray-900'>
      <Navbar setPage={setPage} />
      <div className='p-4'>
        <ProgressBar points={points} />
        {page==='chat' && <Chat addPoints={addPoints} />}
        {page==='wordle' && <WordleGame addPoints={addPoints} />}
        {page==='video' && <VideoLesson />}
        {page==='leaderboard' && <Leaderboard />}
        {page==='admin' && <AdminPanel />}
      </div>
      <ToastContainer position='bottom-right' />
    </div>
  );
}
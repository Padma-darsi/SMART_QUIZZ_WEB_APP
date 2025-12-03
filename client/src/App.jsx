import React, { useState } from 'react';
import Home from './Home';
import Quiz from './Quiz';
import Leaderboard from './Leaderboard';

export default function App(){
  const [page, setPage] = useState('home');
  const [category, setCategory] = useState(null);
  const [player, setPlayer] = useState('');
  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">Smart Quiz</div>
        <div className="nav">
          <button className="navbtn" onClick={()=>setPage('home')}>Home</button>
          <button className="navbtn" onClick={()=>setPage('leaderboard')}>Leaderboard</button>
        </div>
      </header>

      <main className="main">
        {page==='home' && <Home onStart={(cat,name)=>{setCategory(cat); setPlayer(name); setPage('quiz');}} />}
        {page==='quiz' && <Quiz category={category} player={player} onFinish={()=>setPage('leaderboard')} onHome={()=>setPage('home')} />}
        {page==='leaderboard' && <Leaderboard onHome={()=>setPage('home')} />}
      </main>

      <footer className="footer">Smart Quiz • Modern Material UI</footer>
    </div>
  );
}

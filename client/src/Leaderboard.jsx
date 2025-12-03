
import React, {useEffect, useState} from 'react';
import {API} from './api.js';

export default function Leaderboard({onHome}){
  const [data,setData] = useState([]);
  useEffect(()=>{ fetch(`${API}/leaderboard`).then(r=>r.json()).then(setData).catch(console.error); },[]);
  return (
    <div className="leaderboard">
      <h2>Leaderboard</h2>
      <ol>
        {data.map((d,i)=>(
          <li key={d._id}><strong>{d.name}</strong> — {d.score} pts</li>
        ))}
      </ol>
      <button className="btn" onClick={onHome}>Back Home</button>
    </div>
  );
}

import React, {useState} from 'react';
import { FaLandmark, FaFlask, FaCalculator, FaGlobeAsia, FaQuestionCircle } from 'react-icons/fa';

const SUBJECTS = [
  {key:'history', label:'Indian History', icon:<FaLandmark/>},
  {key:'gk', label:'General Knowledge', icon:<FaQuestionCircle/>},
  {key:'science', label:'Science', icon:<FaFlask/>},
  {key:'math', label:'Mathematics', icon:<FaCalculator/>},
  {key:'geography', label:'Indian Geography', icon:<FaGlobeAsia/>}
];

export default function Home({onStart}){
  const [name,setName] = useState('');
  return (
    <div className="home">
      <h1 className="title">Welcome to Smart Quiz</h1>
      <p className="subtitle">Choose a subject and test yourself — adaptive scoring included.</p>

      <div className="card-grid">
        {SUBJECTS.map(s=>(
          <div key={s.key} className="card" onClick={()=>onStart(s.key,name)}>
            <div className="card-icon">{s.icon}</div>
            <div className="card-title">{s.label}</div>
            <div className="card-cta">Start</div>
          </div>
        ))}
      </div>

      <div className="namebox">
        <input placeholder="Enter your name (optional)" value={name} onChange={e=>setName(e.target.value)} />
      </div>
    </div>
  );
}

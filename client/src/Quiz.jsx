import React, { useEffect, useState, useRef } from 'react';
import { API } from './api.js';

export default function Quiz({ category, player, onFinish, onHome }) {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selections, setSelections] = useState([]);
  const [done, setDone] = useState(false);
  const [score, setScore] = useState(0);
  const startRef = useRef(Date.now());

  useEffect(() => {
    if (!category) return;

    setIndex(0);
    setDone(false);
    setScore(0);
    startRef.current = Date.now();

    fetch(`${API}/questions?category=${category}`)
      .then(r => r.json())
      .then(data => {
        // Shuffle questions
        const shuffledQuestions = data.sort(() => Math.random() - 0.5);

        // Shuffle options for each question
        const randomizedQuestions = shuffledQuestions.map(q => ({
          ...q,
          options: q.options.sort(() => Math.random() - 0.5)
        }));

        setQuestions(randomizedQuestions);
        setSelections(Array(randomizedQuestions.length).fill(null));
      })
      .catch(console.error);
  }, [category]);

  if (!questions.length) return <div className="loading">Loading...</div>;

  const q = questions[index];
  const last = index === questions.length - 1;

  function selectOpt(i) {
    if (selections[index] !== null) return; // lock after selection
    const copy = [...selections];
    copy[index] = i;
    setSelections(copy);
  }

  function goNext() {
    if (index < questions.length - 1) setIndex(index + 1);
    else finish();
  }

  function goBack() {
    if (index > 0) setIndex(index - 1);
  }

  async function finish() {
    const timeTakenMs = Date.now() - startRef.current;
    const answers = questions.map((q, i) => ({
      id: q.id,
      selectedIndex: selections[i] === null ? -1 : selections[i]
    }));

    try {
      const res = await fetch(`${API}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: player || 'Anonymous', answers, timeTakenMs })
      });
      const data = await res.json();
      setScore(data.score);
      setDone(true);
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="quiz">
      <div className="quiz-header">
        <h2 className="subject-title">{category}</h2>
        <div className="progress">{index + 1}/{questions.length}</div>
      </div>

      {!done ? (
        <>
          <div className="question-box">
            <h3 className="question-text">{q.question}</h3>
            <div className="options-list">
              {q.options.map((opt, i) => (
                <div
                  key={i}
                  className={`option ${selections[index] === i ? 'selected' : ''}`}
                  onClick={() => selectOpt(i)}
                >
                  <span className="opt-index">{String.fromCharCode(65 + i)}</span>
                  <span>{opt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="quiz-controls">
            <button className="btn dark" onClick={goBack} disabled={index === 0}>Back</button>
            <button className={`btn ${last ? 'light' : 'dark'}`} onClick={goNext}>
              {last ? 'Finish' : 'Next'}
            </button>
          </div>
        </>
      ) : (
        <div className="result">
          <h2>Quiz Complete</h2>
          <p>Your Score: <strong>{score}</strong></p>
          <div className="result-actions">
            <button className="btn" onClick={() => onHome()}>Back to Home</button>
            <button className="btn" onClick={() => onFinish()}>View Leaderboard</button>
          </div>
        </div>
      )}
    </div>
  );
}


const express = require('express');
const router = express.Router();
const Question = require('../models/Question');
const Leaderboard = require('../models/Leaderboard');

// GET /api/questions?category=history  -> returns 8 random questions (no answers)
router.get('/questions', async (req, res) => {
  try {
    const category = req.query.category;
    if (!category) return res.status(400).json({ error: 'category required' });
    const questions = await Question.aggregate([
      { $match: { category } },
      { $sample: { size: 8 } }
    ]);
    const sanitized = questions.map(q => ({ id: q._id, question: q.question, options: q.options }));
    res.json(sanitized);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/submit
// { name, answers: [{id, selectedIndex}], timeTakenMs }
router.post('/submit', async (req, res) => {
  try {
    const { name, answers, timeTakenMs } = req.body;
    if (!answers || !Array.isArray(answers)) return res.status(400).json({ error: 'answers required' });

    const ids = answers.map(a => a.id);
    const questions = await Question.find({ _id: { $in: ids } });

    const map = {};
    questions.forEach(q => { map[q._id.toString()] = q.answerIndex; });

    // Adaptive scoring: +10 correct, -2 wrong
    let score = 0;
    answers.forEach(a => {
      const correct = map[a.id];
      if (a.selectedIndex === correct) score += 10;
      else score -= 2;
    });

    const entry = new Leaderboard({ name: name || 'Anonymous', score, timeTakenMs });
    await entry.save();

    res.json({ score });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const data = await Leaderboard.find().sort({ score: -1, timeTakenMs: 1 }).limit(10);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

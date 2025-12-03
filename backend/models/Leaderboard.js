const mongoose = require('mongoose');
const LeaderboardSchema = new mongoose.Schema({
  name: String,
  score: Number,
  timeTakenMs: Number,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Leaderboard', LeaderboardSchema);

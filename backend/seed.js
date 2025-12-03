require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');

const data = [
  // history (8)
  { category: 'history', question: 'Who was the first Mughal emperor?', options: ['Babur','Akbar','Shah Jahan','Humayun'], answerIndex: 0 },
  { category: 'history', question: 'When did the Battle of Plassey happen?', options: ['1757','1857','1764','1707'], answerIndex: 0 },
  { category: 'history', question: 'Who founded the Maurya Empire?', options: ['Ashoka','Bindusara','Chandragupta Maurya','Harsha'], answerIndex: 2 },
  { category: 'history', question: 'Who was known as the Iron Man of India?', options: ['Gandhi','Sardar Patel','Nehru','Bose'], answerIndex: 1 },
  { category: 'history', question: 'Quit India Movement started in?', options: ['1942','1947','1930','1857'], answerIndex: 0 },
  { category: 'history', question: 'Who wrote Arthashastra?', options: ['Kalidasa','Chanakya','Banabhatta','Tulsidas'], answerIndex: 1 },
  { category: 'history', question: 'Red Fort was built by?', options: ['Akbar','Shah Jahan','Aurangzeb','Babur'], answerIndex: 1 },
  { category: 'history', question: 'First capital of British India?', options: ['Delhi','Mumbai','Calcutta','Madras'], answerIndex: 2 },

  // science (8)
  { category: 'science', question: 'Water formula is?', options: ['H2O','CO2','O2','H2'], answerIndex: 0 },
  { category: 'science', question: 'Planet known as Red Planet?', options: ['Venus','Mars','Jupiter','Mercury'], answerIndex: 1 },
  { category: 'science', question: 'Speed of light approx?', options: ['300 km/s','300,000 km/s','30 km/s','3 km/s'], answerIndex: 1 },
  { category: 'science', question: 'Gas used by plants?', options: ['O2','H2','CO2','N2'], answerIndex: 2 },
  { category: 'science', question: 'Human heart has how many chambers?', options: ['2','3','4','5'], answerIndex: 2 },
  { category: 'science', question: 'SI unit of force?', options: ['Newton','Joule','Pascal','Watt'], answerIndex: 0 },
  { category: 'science', question: 'Which vitamin comes from sunlight?', options: ['A','C','D','K'], answerIndex: 2 },
  { category: 'science', question: 'Largest organ in human body?', options: ['Heart','Skin','Liver','Brain'], answerIndex: 1 },

  // gk (8)
  { category: 'gk', question: 'National animal of India?', options: ['Lion','Tiger','Elephant','Leopard'], answerIndex: 1 },
  { category: 'gk', question: 'Capital of India?', options: ['Mumbai','Chennai','Delhi','Kolkata'], answerIndex: 2 },
  { category: 'gk', question: 'How many states in India?', options: ['28','29','30','27'], answerIndex: 0 },
  { category: 'gk', question: 'Smallest continent?', options: ['Asia','Australia','Antarctica','Europe'], answerIndex: 1 },
  { category: 'gk', question: 'UNO HQ is in?', options: ['London','Paris','New York','Geneva'], answerIndex: 2 },
  { category: 'gk', question: 'World’s longest river?', options: ['Amazon','Nile','Ganga','Yangtze'], answerIndex: 1 },
  { category: 'gk', question: 'Which is a programming language?', options: ['HTML','Java','CSS','XML'], answerIndex: 1 },
  { category: 'gk', question: 'Olympics held every?', options: ['2 yrs','3 yrs','4 yrs','5 yrs'], answerIndex: 2 },

  // math (8)
  { category: 'math', question: '10 + 20 =', options: ['20','40','30','10'], answerIndex: 2 },
  { category: 'math', question: 'Square root of 81?', options: ['7','8','9','6'], answerIndex: 2 },
  { category: 'math', question: 'Value of π (approx)?', options: ['3.14','4.13','3.41','1.43'], answerIndex: 0 },
  { category: 'math', question: '5 × 6 =', options: ['11','20','30','60'], answerIndex: 2 },
  { category: 'math', question: '100 ÷ 4 =', options: ['20','25','30','22'], answerIndex: 1 },
  { category: 'math', question: '12 - 5 =', options: ['5','7','8','6'], answerIndex: 1 },
  { category: 'math', question: '15% of 200 =', options: ['20','40','30','25'], answerIndex: 2 },
  { category: 'math', question: 'Which is odd number?', options: ['12','16','22','17'], answerIndex: 3 },

  // geography (8)
  { category: 'geography', question: 'Largest state of India?', options: ['UP','MP','Rajasthan','Tamil Nadu'], answerIndex: 2 },
  { category: 'geography', question: 'River called Padma in Bangladesh?', options: ['Yamuna','Padma','Brahmaputra','Meghna'], answerIndex: 1 },
  { category: 'geography', question: 'Southernmost point of India?', options: ['Kanyakumari','Indira Point','Goa','Kerala'], answerIndex: 1 },
  { category: 'geography', question: 'Highest peak in India?', options: ['Kanchenjunga','K2','Nanda Devi','Everest'], answerIndex: 0 },
  { category: 'geography', question: 'Sunderbans famous for?', options: ['Tigers','Elephants','Rivers','Mountains'], answerIndex: 0 },
  { category: 'geography', question: 'Largest river island?', options: ['Majuli','Lakshadweep','Diu','Andaman'], answerIndex: 0 },
  { category: 'geography', question: 'Monsoon season is called?', options: ['Winter','Rainy','Summer','Autumn'], answerIndex: 1 },
  { category: 'geography', question: 'Longest river in India?', options: ['Ganga','Godavari','Narmada','Kaveri'], answerIndex: 0 }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await require('./models/Question').deleteMany({});
    await require('./models/Question').insertMany(data);
    console.log('Data inserted');
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.disconnect();
  }
}
seed();

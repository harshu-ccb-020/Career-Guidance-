const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const questions10th = [
  "Do you enjoy solving math problems?",
  "Are you curious about how things work in science?",
  "Do you prefer drawing or writing over calculations?",
  "Are you interested in computers or technology?",
  "Do you enjoy reading books or stories?",
  "Do you like participating in sports or physical activities?",
  "Are you preparing for any entrance exams?",
  "Do you enjoy group discussions or debates?",
  "Do you prefer practical experiments or theoretical learning?",
  "What is your dream career?"
];

const questions12th = [
  "Which stream did you choose in 12th?",
  "Do you enjoy research and analysis?",
  "Are you preparing for competitive exams like NEET, JEE, or CUET?",
  "Do you like coding or building digital tools?",
  "Are you interested in business or finance?",
  "Do you enjoy writing, journalism, or literature?",
  "Are you planning to study abroad?",
  "Do you prefer online or offline learning?",
  "Do you enjoy entrepreneurship or leadership roles?"
];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'voicequiz.html'));
});

app.post('/get-questions', (req, res) => {
  const { completedClass } = req.body;
  const base = completedClass === '10th' ? questions10th : questions12th;
  res.json({ questions: base });
});

app.listen(3001, () => {
  console.log('✅ Voice Mode server running at http://localhost:3001');
});
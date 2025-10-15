const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

const questions10th = [
  "What was your favorite subject in 10th grade?",
  "Are you interested in science or commerce?",
  "Do you enjoy mathematics?",
  "Which extracurricular activity did you participate in?",
  "Do you plan to take up arts or science in higher studies?",
  "Are you interested in coding or computers?",
  "Do you like reading books?",
  "Are you preparing for any entrance exams?",
  "Do you prefer group studies or self-study?",
  "What is your dream career?"
];

const questions12th = [
  "Which stream did you choose in 12th?",
  "Are you preparing for any competitive exams?",
  "Are you interested in research?",
  "Do you like to participate in debates?",
  "Are you planning to study abroad?",
  "Do you enjoy practical experiments?",
  "Are you interested in entrepreneurship?",
  "Do you prefer online or offline classes?",
  "What is your favorite hobby?"
];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'manualquiz.html'));
});

app.post('/get-questions', (req, res) => {
  const { completedClass } = req.body;
  let questions = [];

  if (completedClass === '10th') {
    questions = questions10th;
  } else if (completedClass === '12th') {
    questions = questions12th;
  }

  const formHTML = `
    <div class="container">
      <h2>Answer the following questions</h2>
      <form action="/submit-quiz" method="POST">
        <input type="hidden" name="completedClass" value="${completedClass}">
        ${questions.map((q, i) => `
          <label>${q}</label>
          <input type="text" name="q${i}" required><br><br>
        `).join('')}
        <button type="submit">Submit Quiz</button>
      </form>
    </div>
  `;

  res.send(formHTML);
});

app.post('/submit-quiz', (req, res) => {
  const { completedClass } = req.body;
  const responses = Object.entries(req.body)
    .filter(([key]) => key.startsWith('q'))
    .map(([key, value]) => value.toLowerCase());

  const recommendations = [];

  if (responses.some(r => r.includes("science") || r.includes("experiment"))) {
    recommendations.push("Explore science-related fields like Physics, Biology, or Engineering.");
  }
  if (responses.some(r => r.includes("commerce") || r.includes("business"))) {
    recommendations.push("Commerce might suit you — consider Accounting, Finance, or Economics.");
  }
  if (responses.some(r => r.includes("coding") || r.includes("computer"))) {
    recommendations.push("Technology and Computer Science could be a great fit.");
  }
  if (responses.some(r => r.includes("reading") || r.includes("books"))) {
    recommendations.push("Literature, Journalism, or Law might align with your interests.");
  }
  if (responses.some(r => r.includes("debate") || r.includes("group"))) {
    recommendations.push("Arts, Humanities, or Public Speaking could be worth exploring.");
  }

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <title>Recommendations</title>
    <style>
      body {
        font-family: 'Segoe UI', sans-serif;
        background: #f3f0fa;
        margin: 0;
        padding: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
      }
      .container {
        background: white;
        padding: 40px;
        border-radius: 16px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        width: 90%;
        max-width: 600px;
        text-align: left;
      }
      h2 {
        color: #6a5acd;
        text-align: center;
        margin-bottom: 20px;
      }
      ul {
        padding-left: 20px;
      }
      button {
        background: #6a5acd;
        color: white;
        border: none;
        padding: 12px 24px;
        font-size: 1rem;
        border-radius: 8px;
        cursor: pointer;
        margin-top: 20px;
        transition: background 0.3s ease;
      }
      button:hover {
        background: #5a4db2;
      }
      #toast {
        visibility: hidden;
        min-width: 200px;
        background-color: #6a5acd;
        color: white;
        text-align: center;
        border-radius: 8px;
        padding: 12px;
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 1;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>🎯 Your Recommendations</h2>
      <ul>
        ${recommendations.length > 0
          ? recommendations.map(r => `<li>${r}</li>`).join("")
          : "<li>No strong matches found. Try the full assessment!</li>"}
      </ul>
      <p style="margin-top:20px; font-weight:bold;">If you still have confusion from these suggestions, attempt the assessment.</p>
      <button onclick="showToast()">Attempt Assessment</button>
      <div id="toast">Conducting Assessment!</div>
    </div>
    <script>
      function showToast() {
        const toast = document.getElementById('toast');
        toast.style.visibility = 'visible';
        setTimeout(() => {
          toast.style.visibility = 'hidden';
          window.open('http://localhost:3008', '_blank');
        }, 1000);
      }
    </script>
  </body>
  </html>
  `;

  res.send(html);
});

app.listen(3000, () => {
  console.log('✅ Server running at http://localhost:3000');
});
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Serve static files from the 'public' folder
app.use(express.static("public"));

const questionBank = {
  science: [
    { q: "What is H2O?", options: ["Water", "Oxygen"], answer: "Water" },
    { q: "What is gravity?", options: ["Force", "Energy"], answer: "Force" },
    { q: "Which organ pumps blood?", options: ["Heart", "Lungs"], answer: "Heart" }
  ],
  accounting: [
    { q: "What is a ledger?", options: ["Record book", "Calculator"], answer: "Record book" },
    { q: "What is double-entry?", options: ["Two accounts affected", "Single account"], answer: "Two accounts affected" },
    { q: "What is depreciation?", options: ["Loss in value", "Increase in value"], answer: "Loss in value" }
  ],
  finance: [
    { q: "What is ROI?", options: ["Return on Investment", "Rate of Interest"], answer: "Return on Investment" },
    { q: "What is budgeting?", options: ["Planning expenses", "Spending freely"], answer: "Planning expenses" },
    { q: "What is a stock?", options: ["Ownership share", "Loan"], answer: "Ownership share" }
  ],
  economics: [
    { q: "What is demand?", options: ["Desire to buy", "Supply of goods"], answer: "Desire to buy" },
    { q: "What is GDP?", options: ["Gross Domestic Product", "Government Debt"], answer: "Gross Domestic Product" },
    { q: "What is inflation?", options: ["Rise in prices", "Fall in prices"], answer: "Rise in prices" }
  ],
  engineering: [
    { q: "What does a civil engineer build?", options: ["Bridges", "Books"], answer: "Bridges" },
    { q: "What is CAD?", options: ["Design software", "Accounting tool"], answer: "Design software" },
    { q: "What is voltage?", options: ["Electric pressure", "Water pressure"], answer: "Electric pressure" }
  ],
  computerScience: [
    { q: "What is HTML?", options: ["Web language", "Database"], answer: "Web language" },
    { q: "What is a loop?", options: ["Repeated action", "Single action"], answer: "Repeated action" },
    { q: "What is JavaScript?", options: ["Programming language", "Spreadsheet"], answer: "Programming language" }
  ],
  journalism: [
    { q: "What is a headline?", options: ["Title of article", "Author name"], answer: "Title of article" },
    { q: "What is reporting?", options: ["Gathering news", "Writing fiction"], answer: "Gathering news" },
    { q: "What is a press release?", options: ["Official statement", "Advertisement"], answer: "Official statement" }
  ],
  law: [
    { q: "What is a constitution?", options: ["Set of laws", "Novel"], answer: "Set of laws" },
    { q: "What is a lawyer?", options: ["Legal advisor", "Doctor"], answer: "Legal advisor" },
    { q: "What is a contract?", options: ["Legal agreement", "Casual talk"], answer: "Legal agreement" }
  ],
  arts: [
    { q: "Who painted Mona Lisa?", options: ["Da Vinci", "Picasso"], answer: "Da Vinci" },
    { q: "What is sculpture?", options: ["3D art", "Poem"], answer: "3D art" },
    { q: "What is a canvas?", options: ["Painting surface", "Writing pad"], answer: "Painting surface" }
  ],
  humanities: [
    { q: "What is philosophy?", options: ["Study of existence", "Math"], answer: "Study of existence" },
    { q: "What is sociology?", options: ["Study of society", "Study of planets"], answer: "Study of society" },
    { q: "What is anthropology?", options: ["Study of humans", "Study of animals"], answer: "Study of humans" }
  ]
};

const baseHTML = (bodyContent) => `
<!DOCTYPE html>
<html>
<head>
  <title>Career Assessment</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; background: #f3f0fa; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
    .container { background: white; padding: 40px; border-radius: 16px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1); width: 90%; max-width: 600px; text-align: left; position: relative; z-index: 1; }
    h2 { color: #6a5acd; text-align: center; margin-bottom: 20px; }
    label { font-weight: bold; display: block; margin-top: 15px; }
    input[type="text"], select { padding: 10px; font-size: 1rem; width: 100%; margin-top: 5px; border: 1px solid #ccc; border-radius: 8px; }
    input[type="checkbox"], input[type="radio"] { margin-right: 8px; }
    button { background: #6a5acd; color: white; border: none; padding: 12px 24px; font-size: 1rem; border-radius: 8px; cursor: pointer; margin-top: 20px; transition: background 0.3s ease; }
    button:hover { background: #5a4db2; }
    .cracker { position: fixed; width: 20px; height: 20px; background: radial-gradient(circle, #ffcc00 40%, transparent 41%); border-radius: 50%; animation: explode 1s ease-out forwards; z-index: 999; }
    @keyframes explode { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(5); opacity: 0; } }
  </style>
</head>
<body>
  ${bodyContent}
  <script>
    function launchCrackers() {
      const colors = ["#ffcc00", "#ff6666", "#66ccff", "#99ff99", "#ff99cc"];
      for (let i = 0; i < 20; i++) {
        const cracker = document.createElement("div");
        cracker.className = "cracker";
        cracker.style.top = Math.random() * window.innerHeight + "px";
        cracker.style.left = Math.random() * window.innerWidth + "px";
        cracker.style.background = colors[Math.floor(Math.random() * colors.length)];
        document.body.appendChild(cracker);
        setTimeout(() => cracker.remove(), 1000);
      }
    }
    function shareResult() {
      const text = document.querySelector("h3")?.innerText || "";
      navigator.clipboard.writeText(text);
      alert("Result copied! You can paste it anywhere.");
    }
    window.onload = launchCrackers;
    document.addEventListener("DOMContentLoaded", () => {
      setInterval(() => {
        const cracker = document.createElement("div");
        cracker.className = "cracker";
        cracker.style.left = Math.random() * window.innerWidth + "px";
        cracker.style.top = Math.random() * window.innerHeight + "px";
        document.body.appendChild(cracker);
        setTimeout(() => cracker.remove(), 1000);
      }, 500);
    });
  </script>
</body>
</html>
`;

app.get("/", (req, res) => {
  const form = `
    <div class="container">
      <h2>🎓 Career Assessment</h2>
      <form action="/quiz" method="POST">
        <label>Name: <input type="text" name="name" required></label><br><br>
        <p>Select your interested streams:</p>
        ${Object.keys(questionBank).map(stream => `
          <label><input type="checkbox" name="streams" value="${stream}"> ${stream.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</label><br>
        `).join("")}
        <br><button type="submit">Start Assessment</button>
      </form>
    </div>
  `;
  res.send(baseHTML(form));
});

app.post("/quiz", (req, res) => {
  const { name, streams } = req.body;
  const selectedStreams = Array.isArray(streams) ? streams : [streams];
  let allQuestions = [];

  selectedStreams.forEach(stream => {
       questionBank[stream].forEach((q, i) => {
      allQuestions.push({ ...q, stream, name: `q_${stream}_${i}` });
    });
  });

  allQuestions = allQuestions.sort(() => Math.random() - 0.5);

  const quizForm = `
    <div class="container">
      <h2>Welcome, ${name}</h2>
      <form action="/submit" method="POST">
        <input type="hidden" name="name" value="${name}">
        <input type="hidden" name="streams" value="${selectedStreams.join(",")}">
        ${allQuestions.map(q => `
          <p>${q.q}</p>
          ${q.options.map(opt => `
            <label><input type="radio" name="${q.name}" value="${opt}" required> ${opt}</label><br>
          `).join("")}
        `).join("")}
        <br><button type="submit">Submit Assessment</button>
      </form>
    </div>
  `;
  res.send(baseHTML(quizForm));
});

app.post("/submit", (req, res) => {
  const { name, streams } = req.body;
  const selectedStreams = streams.split(",");
  let scores = {}, totalPerStream = {}, resultDetails = "";

  selectedStreams.forEach(stream => {
    scores[stream] = 0;
    totalPerStream[stream] = questionBank[stream].length;
  });

  selectedStreams.forEach(stream => {
    questionBank[stream].forEach((q, i) => {
      const key = `q_${stream}_${i}`;
      const studentAnswer = req.body[key];
      if (studentAnswer === q.answer) {
        scores[stream]++;
        resultDetails += `<li>✅ "${q.q}" → <b>${stream}</b></li>`;
      }
    });
  });

  const bestStream = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];

  const resultPage = `
  <div class="container">
    <h2>Assessment Result</h2>
    <p><b>Name:</b> ${name}</p>
    <p><b>Streams Attempted:</b> ${selectedStreams.join(", ")}</p>
    <p><b>Scores:</b></p>
    <ul>
      ${selectedStreams.map(s => `<li>${s}: ${scores[s]} / ${totalPerStream[s]}</li>`).join("")}
    </ul>
    <p><b>Correct Answers and Their Streams:</b></p>
    <ul>${resultDetails}</ul>
    <h3>🎯 Recommended Stream: ${bestStream}</h3>

    <button onclick="shareResult()">📤 Share Result</button>
    <br><br>
    <a href="/">Try Again</a>
    <p>Want to know about your Stream? Click this</p>
    <button onclick="window.location.href='/overview.html'">Overview</button>
  </div>
`;


  res.send(baseHTML(resultPage));
});

// ✅ Start the server
app.listen(3008, () => {
  console.log("✅ Server running at http://localhost:3008");
});
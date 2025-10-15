const express = require("express");
const path = require("path");
const app = express();

app.use(express.static("public")); // Serve images
app.use(express.static("views"));  // Serve index.html

const streamDetails = {
  science: {
    description: "Explore the natural world through physics, chemistry, biology, and mathematics.",
    branches: ["Physics", "Chemistry", "Biology", "Mathematics", "Astronomy"],
    careers: ["Doctor", "Engineer", "Scientist", "Pharmacist"],
    image: "science.jpg"
  },
  arts: {
    description: "Express creativity through painting, music, dance, and design.",
    branches: ["Fine Arts", "Performing Arts", "Visual Arts", "Design"],
    careers: ["Artist", "Musician", "Dancer", "Graphic Designer"],
    image: "arts.jpg"
  },
  commerce: {
    description: "Understand business, finance, trade, and economics.",
    branches: ["Accounting", "Finance", "Marketing", "Business Studies"],
    careers: ["Chartered Accountant", "Entrepreneur", "Banker", "Economist"],
    image: "commerce.jpg"
  },
  technology: {
    description: "Build the future with coding, robotics, AI, and engineering.",
    branches: ["Computer Science", "Electronics", "AI & ML", "Cybersecurity"],
    careers: ["Software Developer", "Data Scientist", "Robotics Engineer"],
    image: "technology.jpg"
  },
  sports: {
    description: "Train in physical excellence, teamwork, and competitive spirit.",
    branches: ["Athletics", "Team Sports", "Coaching", "Fitness"],
    careers: ["Athlete", "Coach", "Fitness Trainer", "Sports Analyst"],
    image: "sports.jpg"
  },
  history: {
    description: "Study civilizations, cultures, and historical events.",
    branches: ["Ancient History", "Modern History", "Archaeology", "Political History"],
    careers: ["Historian", "Archaeologist", "Museum Curator", "Civil Services"],
    image: "history.jpg"
  },
  law: {
    description: "Understand legal systems, justice, and rights.",
    branches: ["Criminal Law", "Civil Law", "Corporate Law", "Constitutional Law"],
    careers: ["Lawyer", "Judge", "Legal Advisor", "Public Prosecutor"],
    image: "law.jpg"
  },
  intermediate: {
    description: "Choose foundational subjects to prepare for higher education.",
    branches: ["MPC", "BiPC", "CEC", "HEC", "Vocational"],
    careers: ["Depends on stream: Engineering, Medicine, Commerce, Arts"],
    image: "intermediate.jpg"
  }
};

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname,"overview.html"));
});

app.get("/overview", (req, res) => {
  const stream = req.query.stream;
  const details = streamDetails[stream];
  if (!details) return res.send("Stream not found");

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${stream.charAt(0).toUpperCase() + stream.slice(1)} Overview</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; background: #f0f8ff; text-align: center; padding: 40px; }
        img { width: 400px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.2); }
        h2 { color: #4b0082; }
        p, ul { font-size: 1.1rem; max-width: 700px; margin: auto; text-align: left; }
        ul { list-style: none; padding: 0; }
        li::before { content: "🔹 "; }
        a { display: inline-block; margin-top: 20px; text-decoration: none; background: #6a5acd; color: white; padding: 10px 20px; border-radius: 8px; }
      </style>
    </head>
    <body>
      <h2>🔍 ${stream.charAt(0).toUpperCase() + stream.slice(1)} Overview</h2>
      <img src="${details.image}" alt="${stream} 3D"/>
      <p>${details.description}</p>
      <h3>📂 Branches:</h3>
      <ul>${details.branches.map(b => `<li>${b}</li>`).join("")}</ul>
      <h3>🎯 Career Paths:</h3>
      <ul>${details.careers.map(c => `<li>${c}</li>`).join("")}</ul>
      <a href="/">🔙 Back to Streams</a>
    </body>
    </html>
  `);
});

app.listen(3006, () => {
  console.log("🚀 Server running at http://localhost:3006");
});
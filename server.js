const express = require('express');
const crypto = require('node:crypto');
try {
  process.loadEnvFile();
} catch (err) { }
const { DatabaseSync } = require('node:sqlite');

const app = express();
app.use(express.json());
app.use(require('./auth'));
app.use(express.static('public'));

const db = new DatabaseSync('quiz.db');
const Database = require('libsql');
const udb = new Database(process.env.TURSO_DATABASE_URL, { authToken: process.env.TURSO_AUTH_TOKEN });

udb.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
  )
`);
try {
  udb.exec('ALTER TABLE users ADD COLUMN username TEXT');
} catch (err) { }
udb.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username)');
udb.exec(`
  CREATE TABLE IF NOT EXISTS results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    date TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);
try {
  udb.exec('ALTER TABLE results ADD COLUMN details TEXT');
} catch (err) { }
db.exec(`
  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject TEXT NOT NULL,
    topic TEXT NOT NULL,
    level TEXT NOT NULL,
    question TEXT NOT NULL,
    option1 TEXT NOT NULL,
    option2 TEXT NOT NULL,
    option3 TEXT NOT NULL,
    option4 TEXT NOT NULL,
    answer INTEGER NOT NULL
  )
`);
try {
  db.exec('ALTER TABLE questions ADD COLUMN image TEXT');
} catch (err) { }

const count = db.prepare('SELECT COUNT(*) AS c FROM questions').get().c;

if (count === 0) {
  const insert = db.prepare(
    'INSERT INTO questions (subject, topic, level, question, option1, option2, option3, option4, answer) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  );
  insert.run('Computer Science', 'C Programming', 'Easy', 'Which symbol is used to end a statement in C?', ':', ';', '.', ',', 2);
  insert.run('Computer Science', 'C Programming', 'Easy', 'Which function is used to print output in C?', 'cout', 'print', 'printf', 'echo', 3);
  insert.run('Computer Science', 'C Programming', 'Easy', 'Which header file is needed for printf?', 'stdlib.h', 'stdio.h', 'string.h', 'math.h', 2);
  insert.run('Computer Science', 'C Programming', 'Easy', 'Which data type stores a whole number in C?', 'float', 'char', 'int', 'double', 3);
  insert.run('Computer Science', 'C Programming', 'Easy', 'Which operator is used to get the remainder in C?', '/', '%', '*', '&', 2);
}
const questionFiles = [
  ['Computer Science', './questions-c-easy', 'Easy'],
  ['Physics', './questions-physics-11-easy', 'Easy'],
  ['Physics', './questions-physics-12-easy', 'Easy'],
  ['Physics', './questions-neet-physics-medium', 'Medium'],
  ['Physics', './questions-neet-physics-medium-2', 'Medium'],
  ['Physics', './questions-neet-physics-medium-3', 'Medium'],
  ['Physics', './questions-neet-physics-medium-4', 'Medium'],
  ['Physics', './questions-neet-physics-medium-5', 'Medium'],
  ['Physics', './questions-neet-physics-medium-6', 'Medium'],
  ['Physics', './questions-neet-physics-medium-7', 'Medium'],
  ['Physics', './questions-neet-physics-medium-8', 'Medium'],
  ['Physics', './questions-neet-physics-medium-9', 'Medium'],
  ['Physics', './question-neet-physics-medium-10', 'Medium'],
  ['Physics', './questions-neet-physics-medium-11', 'Medium'],
  ['Physics', './questions-neet-physics-medium-12', 'Medium'],
  ['Physics', './questions-neet-physics-medium-13', 'Medium'],
  ['Physics', './questions-neet-physics-medium-14', 'Medium'],
  ['Physics', './questions-neet-physics-medium-15', 'Medium'],
  ['Physics', './questions-neet-physics-medium-16', 'Medium'],
  ['Physics', './questions-neet-physics-medium-17', 'Medium'],
  ['Physics', './questions-neet-physics-medium-18', 'Medium'],
  ['Physics', './question-neet-physics-medium-19', 'Medium'],
  ['Physics', './questions-neet-physics-medium-21', 'Medium'],
  ['Physics', './questions-neet-physics-medium-22', 'Medium'],
  ['Physics', './questions-neet-physics-medium-23', 'Medium'],
  ['Physics', './questions-neet-physics-medium-24', 'Medium'],
  ['Physics', './questions-neet-physics-medium-25', 'Medium'],
  ['Physics', './questions-neet-physics-medium-26', 'Medium'],
  ['Physics', './questions-neet-physics-medium-27', 'Medium'],
  ['Physics', './questions-neet-physics-medium-20', 'Medium'],
  ['Physics', './questions-neet-physics-medium-1', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-1', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-2', 'Medium'],
  ['Chemistry', './question-neet-chemistry-medium-3', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-4', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-5', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-6', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-7', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-8', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-9', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-10', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-11', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-12', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-13', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-14', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-15', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-16', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-17', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-18', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-19', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-20', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-21', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-22', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-23', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-24', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-25', 'Medium'],
  ['Chemistry', './questions-ncert-chemistry-easy-1', 'Easy'],
  ['Chemistry', './questions-ncert-chemistry-easy-2', 'Easy'],
  ['Chemistry', './questions-ncert-chemistry-easy-3', 'Easy'],
  ['Biology', './questions-ncert-biology-easy-1', 'Easy'],
  ['Biology', './questions-ncert-biology-easy-2', 'Easy'],
  ['Biology', './questions-ncert-biology-easy-3', 'Easy'],
  ['Biology', './questions-ncert-biology-easy-4', 'Easy'],
  ['Biology', './questions-ncert-biology-easy-5', 'Easy'],
  ['Biology', './questions-ncert-biology-easy-6', 'Easy'],
  ['Chemistry', './questions-neet-chemistry-medium-26', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-27', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-28', 'Medium'],
  ['Chemistry', './questions-neet-chemistry-medium-29', 'Medium'],
  ['Biology', './questions-neet-biology-medium-1', 'Medium'],
  ['Biology', './questions-neet-biology-medium-2', 'Medium'],
   ['Biology', './questions-neet-biology-medium-3', 'Medium'],
    ['Biology', './questions-neet-biology-medium-4', 'Medium'],
    ['Biology', './questions-neet-biology-medium-5', 'Medium'],
    ['Biology', './questions-neet-biology-medium-6', 'Medium'],
    ['Biology', './questions-neet-biology-medium-7', 'Medium'],
    ['Biology', './questions-neet-biology-medium-8', 'Medium'],
    ['Biology', './questions-neet-biology-medium-9', 'Medium'],
    ['Biology', './questions-neet-biology-medium-10', 'Medium'],
    ['Biology', './questions-neet-biology-medium-11', 'Medium'],
    ['Biology', './questions-neet-biology-medium-12', 'Medium'],
    ['Biology', './questions-neet-biology-medium-13', 'Medium'],
    ['Biology', './questions-neet-biology-medium-14', 'Medium'],
    ['Biology', './questions-neet-biology-medium-15', 'Medium'],
    ['Biology', './questions-neet-biology-medium-16', 'Medium'],
    ['Biology', './questions-neet-biology-medium-17', 'Medium'],
        ['Biology', './questions-neet-biology-medium-18', 'Medium']

];
const questionExists = db.prepare('SELECT id FROM questions WHERE question = ? AND topic = ?');
const addQuestion = db.prepare(
  'INSERT INTO questions (subject, topic, level, question, option1, option2, option3, option4, answer) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
);

db.exec(`
  DELETE FROM questions
  WHERE topic = 'Motion in a Straight Line'
  AND (question LIKE 'The velocity-time graph of a body shows%'
    OR question LIKE 'Which position-time (x - t) graph represents%'
    OR question LIKE 'The displacement-time graphs of two moving particles make%')
`);

db.exec(`
  DELETE FROM questions
  WHERE topic = 'Motion in a Straight Line'
  AND (question LIKE 'The velocity-time graph of a body shows%'
    OR question LIKE 'Which position-time (x - t) graph represents%'
    OR question LIKE 'The displacement-time graphs of two moving particles make%')
`);
db.exec(`
  DELETE FROM questions
  WHERE topic IN ('Alcohols, Phenols and Ethers', 'Aldehydes, Ketones and Carboxylic Acids')
  AND question LIKE 'Match%'
`);

const setImage = db.prepare('UPDATE questions SET image = ? WHERE question = ? AND topic = ?');
db.exec('CREATE INDEX IF NOT EXISTS idx_questions ON questions(question, topic)');
db.exec('BEGIN');

questionFiles.forEach(function (f) {
  const list = require(f[1]);
  // if (f[0] === 'Chemistry') console.log('Chemistry file:', f[1], list.length, 'questions, topic =', list[0] && list[0][0]);
  list.forEach(function (q) {
    if (!questionExists.get(q[1], q[0])) {
      addQuestion.run(f[0], q[0], f[2], q[1], q[2], q[3], q[4], q[5], q[6]);
    }
    if (q[7]) {
      setImage.run(q[7], q[1], q[0]);
    }
  });
});
db.exec('COMMIT');
db.exec("UPDATE questions SET subject = 'Chemistry' WHERE subject = 'chemistry'");
const otps = new Map();

app.post('/send-otp', async (req, res) => {
  const email = String(req.body.email || '').trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email' });
  }
  if (udb.prepare('SELECT id FROM users WHERE email = ?').get(email)) {
    return res.status(400).json({ message: 'This email is already registered' });
  }
  const old = otps.get(email);
  if (old && Date.now() - old.sent < 60000) {
    return res.status(429).json({ message: 'Please wait 1 minute before trying again' });
  }

  const code = String(crypto.randomInt(100000, 1000000));

  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api-key': process.env.BREVO_API_KEY },
      body: JSON.stringify({
        sender: { name: 'Sigma Quiz', email: process.env.SENDER_EMAIL },
        to: [{ email }],
        subject: 'Your Sigma Quiz OTP',
        textContent: 'Your OTP is ' + code + '. It is valid for 10 minutes.'
      })
    });
    if (!r.ok) {
      console.log('Brevo error:', await r.text());
      return res.status(500).json({ message: 'Could not send OTP' });
    }
    otps.set(email, { code, sent: Date.now(), tries: 0 });
    res.json({ message: 'OTP sent to your email' });
  } catch (err) {
    res.status(500).json({ message: 'Could not send OTP' });
  }
});
app.post('/signup', (req, res) => {
  const { name, username, email, password } = req.body;

  if (!name || !username || !email || !password) {
    return res.status(400).json({ message: 'Please fill all fields' });
  }

  const usernameRule = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{4,20}$/;
  if (!usernameRule.test(username)) {
    return res.status(400).json({
      message: 'Username must be 4-20 characters with at least 1 letter, 1 number and 1 special character'
    });
  }

  if (udb.prepare('SELECT id FROM users WHERE username = ?').get(username)) {
    return res.status(400).json({ message: 'This username is already taken' });
  }
    const saved = otps.get(String(email).trim());
  if (!saved || Date.now() - saved.sent > 600000 || saved.tries >= 5) {
    return res.status(400).json({ message: 'Please request a new OTP' });
  }
  if (saved.code !== String(req.body.otp || '').trim()) {
    saved.tries++;
    return res.status(400).json({ message: 'Wrong OTP' });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');

  try {
    udb.prepare('INSERT INTO users (name, username, email, password) VALUES (?, ?, ?, ?)')
      .run(name, username, email, salt + ':' + hash);
    res.json({ message: 'Signup successful' });
   } catch (err) {
    console.log('OTP send failed:', err.message, err.cause ? err.cause.message : '');
    res.status(500).json({ message: 'Could not send OTP' });
  }
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = udb.prepare('SELECT * FROM users WHERE email = ?').get(email);

  if (user && user.password.includes(':')) {
    const [salt, hash] = user.password.split(':');
    const check = crypto.scryptSync(password, salt, 64).toString('hex');
    if (check === hash) {
      return res.json({ message: 'Login successful', name: user.name });
    }
  }

  res.status(401).json({ message: 'Incorrect email or password' });
});
const GOOGLE_CLIENT_ID = '840632088838-61ho2ij1k2gl8ghqfrr6ocq785dicg67.apps.googleusercontent.com';

app.post('/google-login', async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    return res.status(400).json({ message: 'Missing Google token' });
  }

  try {
    const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential));
    const info = await r.json();

    if (!r.ok || info.aud !== GOOGLE_CLIENT_ID || String(info.email_verified) !== 'true') {
      return res.status(401).json({ message: 'Google login failed' });
    }

    let user = udb.prepare('SELECT * FROM users WHERE email = ?').get(info.email);

    if (!user) {
      udb.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)')
        .run(info.name || info.email, info.email, 'google');
      user = udb.prepare('SELECT * FROM users WHERE email = ?').get(info.email);
    }

    res.json({ message: 'Login successful', name: user.name, email: user.email });
  } catch (err) {
    res.status(500).json({ message: 'Google login is not available right now' });
  }
});
app.post('/save-result', (req, res) => {
  const { email, subject, score, total } = req.body;

  if (!email || !subject || score === undefined || !total) {
    return res.status(400).json({ message: 'Missing result data' });
  }

  udb.prepare('INSERT INTO results (email, subject, score, total) VALUES (?, ?, ?, ?)')
    .run(email, subject, score, total);

  res.json({ message: 'Result saved' });
});
app.get('/questions', (req, res) => {
  const { subject, topic, level } = req.query;

  let count = parseInt(req.query.count, 10);
  if (!count || count < 1) count = 1000;

  const rows = db.prepare(
    'SELECT id, question, option1, option2, option3, option4, image FROM questions WHERE subject = ? AND topic = ? AND level = ? ORDER BY RANDOM() LIMIT ?'
  ).all(subject, topic, level, count);

  res.json(rows);
});

app.get('/question-count', (req, res) => {
  const { subject, topic, level } = req.query;

  const row = db.prepare(
    'SELECT COUNT(*) AS c FROM questions WHERE subject = ? AND topic = ? AND level = ?'
  ).get(subject, topic, level);

  res.json({ count: row.c });
});
app.post('/submit-quiz', (req, res) => {
  const { email, subject, answers } = req.body;

  if (!email || !subject || !Array.isArray(answers) || answers.length === 0) {
    return res.status(400).json({ message: 'Missing quiz data' });
  }

  const getQuestion = db.prepare('SELECT * FROM questions WHERE id = ?');
  let score = 0;
  const wrong = [];

  answers.forEach(function (a) {
    const q = getQuestion.get(a.id);
    if (!q) return;

    if (q.answer === a.selected) {
      score++;
    } else {
      const options = [q.option1, q.option2, q.option3, q.option4];
      wrong.push({
        question: q.question,
        yourAnswer: options[a.selected - 1],
        correctAnswer: options[q.answer - 1]
      });
    }
  });

  const total = answers.length;
  const accuracy = Math.round((score / total) * 100);

    const first = getQuestion.get(answers[0].id);
  const details = JSON.stringify({ topic: first ? first.topic : '', wrong });
  udb.prepare('INSERT INTO results (email, subject, score, total, details) VALUES (?, ?, ?, ?, ?)')
    .run(email, subject, score, total, details);
  res.json({ score, total, accuracy, wrong });
});
app.post('/ask-ai', async (req, res) => {
  const { message, question, yourAnswer, correctAnswer } = req.body;

  if (!message) {
    return res.status(400).json({ message: 'Please type a message' });
  }

  const prompt =
    'You are a friendly quiz tutor. A student got this question wrong.\n' +
    'Question: ' + question + '\n' +
    "Student's answer: " + yourAnswer + '\n' +
    'Correct answer: ' + correctAnswer + '\n\n' +
    "Student's request: " + message + '\n\n' +
    'Reply in simple English. Use plain text only: do not use asterisks, backticks, hashes or any markdown symbols. ' +
    'Keep the answer short and easy to read, with each point on a new line. ' +
    'If they ask for more questions, give them as a numbered list with 4 options (A, B, C, D) on separate lines and put the answers at the end.';

  try {
    const r = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      }
    );
    const data = await r.json();

    if (!r.ok) {
      return res.status(500).json({ message: 'AI error: ' + (data.error ? data.error.message : 'unknown') });
    }

    const reply = data.candidates[0].content.parts[0].text;
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ message: 'AI is not available right now' });
  }
});
app.post('/chat', async (req, res) => {
  const { history, wrong } = req.body;

  if (!Array.isArray(history) || history.length === 0) {
    return res.status(400).json({ message: 'Please type a message' });
  }

  let context = '';
  if (Array.isArray(wrong) && wrong.length > 0) {
    context = 'The student just finished a quiz and got these questions wrong:\n';
    wrong.forEach(function (w, i) {
      context += (i + 1) + '. ' + w.question +
        ' (Student answered: ' + w.yourAnswer + ', Correct: ' + w.correctAnswer + ')\n';
    });
  }

  const systemText =
    'You are a friendly quiz tutor chatting with a student on a quiz website. ' + context +
    '\nReply in simple English. Use plain text only: no asterisks, backticks, hashes or markdown symbols. ' +
    'For maths and physics, always write real Unicode symbols such as √, π, α, β, γ, θ, ω, λ, μ, ε₀, ×, ÷, ±, °, ², ³, ⁻¹, ⁻², ≈, ≠. ' +
    'Never write words like root, alpha, pi, or use ^ and * for powers and multiplication. ' +
    'For theory questions, keep the answer short and easy to read, with each point on a new line. ' +
    'For any numerical or calculation question, always give a complete detailed solution in this order, each on a new line: ' +
    'Given (list all values with units), To find, Formula (write the formula used and name each symbol), ' +
    'Solution (show every step with substitution of values and units, one step per line), ' +
    'Final Answer (with unit), and then Check (a one-line quick verification of the answer). ' +
    'If the student gives the options of a question, also say which option is correct and why the other options are wrong. ' +
    'If the student asks for more questions, give a numbered list with 4 options (A, B, C, D) on separate lines and put the answers at the end.';

  const contents = history.slice(-20).map(function (m) {
    return { role: m.role === 'user' ? 'user' : 'model', parts: [{ text: String(m.text) }] };
  });

  try {
    const r = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemText }] },
          contents: contents
        })
      }
    );
    const data = await r.json();

    if (!r.ok) {
      return res.status(500).json({ message: 'AI error: ' + (data.error ? data.error.message : 'unknown') });
    }

    res.json({ reply: data.candidates[0].content.parts[0].text });
  } catch (err) {
    res.status(500).json({ message: 'AI is not available right now' });
  }
});
app.get('/history', (req, res) => {
  const rows = udb.prepare(
    'SELECT subject, score, total, date, details FROM results WHERE email = ? ORDER BY id DESC'
  ).all(String(req.query.email || ''));
  res.json(rows);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
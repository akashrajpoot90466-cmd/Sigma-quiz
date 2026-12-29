const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync('quiz.db');
db.prepare("DELETE FROM questions WHERE topic = 'Oscillations'").run();
console.log('Oscillations questions deleted. Now run: node server.js');
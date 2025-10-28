// Load environment variables
require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT;

// ✅ Middleware: parse incoming JSON
app.use(express.json());

// ✅ Root route
app.get('/', (req, res) => {
  res.send('Welcome to My Week 2 API!');
});

// ✅ POST /user - Create a user
app.post('/user', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  res.status(201).json({ message: `Hello, ${name}!` });
});

// ✅ GET /user/:id - Fetch a user by ID
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `User ${id} profile` });
});

//400 Handler for JSON parsing errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  next();
});
// ✅ Error Handler (for unexpected errors)
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ error: 'Something went wrong!' });
});

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

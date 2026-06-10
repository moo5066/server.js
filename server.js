const express = require('express');

const app = express();
const port = 8000;

// Middleware
app.use(express.json());

// Data
const users = [
  {
    id: 1,
    name: 'john',
    age: 12,
  },
  {
    id: 2,
    name: 'mohammed',
    age: 21,
  }
];

// Home route
app.get('/', (req, res) => {
  res.send('hello 🌎');
});

// Get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// Register user
app.post('/register', (req, res) => {
  console.log('BODY:', req.body);

  if (!req.body || !req.body.name || !req.body.age) {
    return res.status(400).json({
      message: 'name and age are required'
    });
  }

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    age: req.body.age
  };

  users.push(newUser);

  res.status(201).json({
    message: 'success',
    user: newUser
  });
});

// Start server
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
const express = require('express');

const app = express();
const port = 8000;

// Middleware
app.use(express.json());

// Data
let users = [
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
  console.log('BODY INFO', req.body);

  if (!req.body || !req.body.name || !req.body.age) {
    return res.status(400).json({
      message: 'name and age are required'
    });
  }

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    age: req.body.age,
    // dbo:req.body.dbo
  };


  
  users.push(newUser);
res.status(201).json(users)

});


// another get


app.get('/test',(req,res)=>{
  res.send('Hi Mohamed Abdulakdir')
})




// delete user

app.delete('/delete-user/:id', (req,res)=>{

const deleteUser=req.params.id

users=users.filter((users)=>users.id!==deleteUser)
res.json(users)


})



// Start server
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
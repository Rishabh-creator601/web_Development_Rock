import express from 'express';

const app = express();
const PORT = 3000;

// In-memory user list
const users = [];

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// Home -> Login page
app.get('/', (req, res) => {
  res.redirect('/login');
});

// Login page
app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// Handle Login
//  login is entry of already registered user 
//  GET method will show the login form and POST will process the filled up form
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return res.render('login', { error: 'Invalid email or password.' });
  }

  // No session/token: pass the user's name directly to the view
  res.render('dashboard', { name: user.name });
});

// Register page
// new entry 
app.get('/register', (req, res) => {
  res.render('register', { error: null });
});

// Handle Register
app.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.render('register', { error: 'Email already registered.' });
  }

  users.push({ name, email, password });

  // Send straight to dashboard after registering
  res.render('dashboard', { name });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

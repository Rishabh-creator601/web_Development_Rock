import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = 3000;

// Middleware to parse incoming cookies into req.cookies
app.use(cookieParser());

// 1. STORE (Set) a cookie
app.get('/set-cookie', (req, res) => {
  res.cookie('username', 'Rahul', {
    maxAge: 1000 * 60 * 60, // Expires in 1 hour (in milliseconds)
    httpOnly: true,         // Prevents client-side JS from reading the cookie
  });

  res.send('Cookie has been set! Go to <a href="/get-cookie">/get-cookie</a> to read it.');
});

// 2. READ cookies
app.get('/get-cookie', (req, res) => {
  const username = req.cookies.username;

  if (!username) {
    return res.send('No cookie found. Visit <a href="/set-cookie">/set-cookie</a> first.');
  }

  res.send(`Welcome back, ${username}! All cookies: ${JSON.stringify(req.cookies)}`);
});

// 3. DELETE (Clear) a cookie
app.get('/clear-cookie', (req, res) => {
  res.clearCookie('username');
  res.send('Cookie deleted!');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

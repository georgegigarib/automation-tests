const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware for parsing body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// App Routes (Will be populated as we create apps)
app.get('/heladeria', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'heladeria.html'));
});

app.get('/pasteleria', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'pasteleria.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'dashboard.html'));
});

app.get('/calculadora', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'calculadora.html'));
});

app.get('/tienda', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'tienda.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

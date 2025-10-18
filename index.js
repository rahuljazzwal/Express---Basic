const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index');
});

// Render login page
app.get('/login', (req, res) => {
    res.render('login');
});

// Handle login form submission (simple demo)
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    // For demo, accept any username/password
    if (username && password) {
        res.send(`Logged in as ${username}`);
    } else {
        res.send('Login failed');
    }
});

app.get('/author/:username', (req, res) => {
    res.send(`Welcome,${req.params.username}`);
});

app.get('/author/:username/:age', (req, res) => {
    res.send(`Welcome,${req.params.username} age is ${req.params.age}`);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
const express = require('express');

const app = express();

// Home Route
app.get('/', (req, res) => {
    res.send("<h1>Welcome to Home Page</h1>");
});

// About Route
app.get('/about', (req, res) => {
    res.send("<h1>About Us Page</h1>");
});

// Contact Route
app.get('/contact', (req, res) => {
    res.send("<h1>Contact Us Page</h1>");
});

// Services Route
app.get('/services', (req, res) => {
    res.send("<h1>Our Services Page</h1>");
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
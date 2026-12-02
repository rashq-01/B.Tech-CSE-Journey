const express = require('express');
const mysql = require('mysql2');

const app = express();

app.use(express.json());

// Connect to MySQL Database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'your_password',
    database: 'college'
});

// Check database connection
db.connect((err) => {
    if (err) {
        console.log("Database connection failed");
    } else {
        console.log("MySQL Connected Successfully");
    }
});

// API Route to fetch students
app.get('/students', (req, res) => {

    db.query('SELECT * FROM students', (err, result) => {

        if (err) {
            res.status(500).send("Error fetching data");
        } else {
            res.json(result);
        }

    });

});

// Start Express Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});



/*

CREATE DATABASE college;

USE college;

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50),
    email VARCHAR(100)
);

INSERT INTO students (name, email)
VALUES
('Rajesh', 'rajesh@gmail.com'),
('Rahul', 'rahul@gmail.com');


*/
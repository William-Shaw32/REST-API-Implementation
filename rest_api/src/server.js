// This is the server file setup for the program

// Express setup
const express = require('express');
const path = require('path');
const app = express();

// Routes
const student_routes = require('./routes/student_routes.js');
const course_routes = require('./routes/course_routes.js');
const enrollment_routes = require('./routes/enrollment_routes.js');

// Port number
const PORT = process.env.PORT || 3000;

// For parsing html forms
app.use(express.urlencoded({ extended: true }));

// For json
app.use(express.json());

// For serving static html
app.use(express.static(path.join(__dirname, '..', '..', 'client')));

// Route Mounts
app.use('/students', student_routes);
app.use('/courses', course_routes);
app.use('/enrollments', enrollment_routes);

// Route to home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', '..', 'client', 'home.html'));
});

// Starts the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
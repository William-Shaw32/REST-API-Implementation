// This is the routes file for the students resource. It routes crud operations on the students resource to the appropriate controller function

const express = require('express');
const router = express.Router();
const students_controller = require('../controllers/students_controller.js');

// Get all courses for a given student
router.get('/summary', students_controller.readCoursesOfStudent);

module.exports = router;
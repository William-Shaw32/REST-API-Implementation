// This is the routes file for the courses resource. It routes crud operations on the courses resource to the appropriate controller function

const express = require('express');
const router = express.Router();
const courses_controller = require('../controllers/courses_controller.js');

// Get all courses
router.get('/all', courses_controller.readAllCourses);
// Get all students and their grades for a course
router.get('/summary', courses_controller.readStudentsAndGradesOfCourse);
// Update all grades for a course
router.post('/grades', courses_controller.updateGradesOfCourse)

module.exports = router;
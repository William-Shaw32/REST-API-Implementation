// This is the routes file for the enrollments resource. It routes crud operations on the enrollments resource to the appropriate controller function

const express = require('express');
const router = express.Router();
const enrollments_controller = require('../controllers/enrollments_controller.js');

// Create a single enrollment
router.post('/', enrollments_controller.createEnrollment);

module.exports = router;
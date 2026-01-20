// This is the controller file for the enrollments resource. It handles requests and responses for the enrollments resource

const enrollment_model = require('../models/enrollment_model.js');
const student_model = require('../models/student_model.js');

// Creates a single enrollment
async function createEnrollment(req, res)
{
    const { student_id, course_id } = req.body;
    
    // Checks if student exists
    const student = await student_model.read(student_id);
    if (student === null)
        return res.redirect('/enroll_students.html?error_message=' + encodeURIComponent('Student not found') + '&course_id=' + course_id);

    // Checks if enrollment already exists
    const enrollment = await enrollment_model.read(student_id, course_id);
    if (enrollment !== null)
        return res.redirect('/enroll_students.html?error_message=' + encodeURIComponent('Student already enrolled') + '&course_id=' + course_id);

    // Creates the enrollment
    await enrollment_model.create(student_id, course_id);

    // Redirects
    res.redirect('/enroll_students.html?success_message=' + encodeURIComponent('Enrolled successfully') + '&course_id=' + course_id);
}

module.exports = { createEnrollment };
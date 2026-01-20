// This is the controller file for the students resource. It handles requests and responses for the students resource

const student_model = require('../models/student_model.js');

// Get all courses for a given student
async function readCoursesOfStudent(req, res)
{
    const student_id = req.query.student_id;

    // Checks if student exists
    const student = await student_model.read(student_id);
    if (student === null)
        return res.status(404).json({ error: 'Student not found' });

    // Gets the courses for that student
    const join_data = await student_model.readCoursesOfStudent(student_id);

    // Returns the data
    return res.json({
        message: "Student courses retrieved",
        join_data: join_data    
    });
}

module.exports = { readCoursesOfStudent };  
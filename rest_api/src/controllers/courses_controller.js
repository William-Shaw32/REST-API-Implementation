// This is the controller file for the courses resource. It handles requests and responses for the courses resource

const course_model = require('../models/course_model.js');

// Gets all courses 
async function readAllCourses(req, res)
{
    const courses = await course_model.readAll();
    res.json(courses);
}

// Gets all students and their grades for a given course
async function readStudentsAndGradesOfCourse(req, res)
{
    const course_id = req.query.course_id;
    const join_data = await course_model.readStudentsAndGrades(course_id);
    return res.json(join_data);
}

// Updates all grades for a given course
async function updateGradesOfCourse(req, res)
{
    const { course_id, grades } = req.body;
    await course_model.updateGrades(course_id, grades);
    res.redirect('/assign_grades.html?success_message=' + encodeURIComponent('Grades Assigned Successfully') + '&course_id=' + course_id);
}

module.exports = { readAllCourses, readStudentsAndGradesOfCourse, updateGradesOfCourse};
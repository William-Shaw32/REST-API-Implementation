// This is the model file for the students table. It handles communication with the students table in the database

const db = require('../db.js');

const student = 
{
    // Gets a single student by id
    async read(student_id)
    {
        const query = 'SELECT * FROM students WHERE student_id = ?';
        const [rows] = await db.execute(query, [student_id]);
        if (rows.length === 0)
            return null;
        return rows[0];
    },

    // Gets all courses for a given student
    async readCoursesOfStudent(student_id)
    {
        const query = `
        SELECT 
            s.student_id,
            s.first_name,
            s.last_name,
            c.course_code,
            c.course_name 
        FROM students s
        JOIN enrollments e
            ON s.student_id = e.student_id
        JOIN courses c
            ON e.course_id = c.course_id
        WHERE s.student_id = ?;`;
        const [rows] = await db.execute(query, [student_id]);
        return rows;
    }
};

module.exports = student;
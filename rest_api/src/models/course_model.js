// This is the model file for the courses table. It handles communication with the courses table in the database

const db = require('../db.js');

const course = 
{
    // Gets all courses
    async readAll()
    {
        const query = 'SELECT * FROM courses';
        const [rows] = await db.execute(query);
        return rows;
    },

    // Gets all students and their grades for a given course
    async readStudentsAndGrades(course_id)
    {
        const query = `
        SELECT
            c.course_code,
            c.course_name,
            s.student_id,
            s.first_name,
            s.last_name,
            COALESCE(e.grade, 'IP') as grade
        FROM courses c
        JOIN enrollments e
            ON c.course_id = e.course_id
        JOIN students s
            ON e.student_id = s.student_id
        WHERE c.course_id = ?;`;
        const [rows] = await db.execute(query, [course_id]);  
        return rows; 
    },

    // Updates all grades in a given courses
    async updateGrades(course_id, grades)
    {
        for (const g of grades)
        {
            const query = `
            UPDATE enrollments
            SET grade = ?
            WHERE student_id = ? AND course_id = ?;`;
            await db.execute(query, [g.grade, g.student_id, course_id]);
        }
    }
};

module.exports = course;
// This is the model file for the enrollments table. It handles communication with the enrollments table in the database

const db = require('../db.js');

const enrollment = 
{
    // Creates a single enrollment
    async create(student_id, course_id)
    {
        const query = `
        INSERT INTO enrollments (student_id, course_id) 
        VALUES (?, ?)`;
        await db.execute(query, [student_id, course_id]);
    },

    // Gets a single enrollment
    async read(student_id, course_id)
    {
        const query = 'SELECT * FROM enrollments WHERE student_id = ? AND course_id = ?';
        const [rows] = await db.execute(query, [student_id, course_id]);
        if (rows.length === 0)
            return null;
        return rows[0];
    }
};

module.exports = enrollment;
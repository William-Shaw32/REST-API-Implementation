// This is the configuration file for the database connection

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: '' // Insert database name here
});

module.exports = pool;  
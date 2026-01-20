-- This is the schema file for the database

-- students entity table
CREATE TABLE students
(
    student_id VARCHAR(8) PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL
);

-- courses entity table
CREATE TABLE courses
(
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(50) NOT NULL UNIQUE, 
    course_name VARCHAR(150) NOT NULL 
);

-- enrollments relation table
CREATE TABLE enrollments
(
    student_id VARCHAR(8) NOT NULL,
    course_id INT NOT NULL,
    grade VARCHAR(3),                  
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(student_id)  ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE
);      


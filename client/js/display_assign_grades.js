// This is the frontend js file for dynamically printing the students and grades in the assign grades form for a given class

// DOM elements
const table_row_template = document.getElementById('grades_summary_table_template');
const table_body = document.getElementById('grades_summary_table_body');

// Parses url
const params = new URLSearchParams(window.location.search);
const course_id = params.get("course_id");
const success_message = params.get('success_message');

if(course_id !== null)
{
    // Read all students and grades query
    fetch(`/courses/summary?course_id=${course_id}`)
        .then(res => res.json())
        .then(data => populatePage(data))
        .catch(err => handleError(err));
}

// Status message box
const msg_div = document.getElementById('msg_div');
if (success_message !== null)
{
    msg_div.textContent = success_message;
    msg_div.style.color = 'green';
}  

// Error function   
function handleError(err)
{
    console.error(err);
}

// Function to populate the forms with course info
function populatePage(rows)
{
    if (rows.length === 0)
        return;
    // Sets course info DOMs
    document.getElementById('course_code').textContent = rows[0].course_code;
    document.getElementById('course_name').textContent = rows[0].course_name;
    document.getElementById('course_id_input').value = course_id;
    // Loop to populate table
    for(let i = 0; i < rows.length; i++)
    {
        populateTable(rows[i], i);
    }
}

// Function to populate a single row with student info
function populateTable(row, index)
{
    const table_row_clone = table_row_template.content.cloneNode(true); // Template clone
    // Dynamically sets DOMs
    table_row_clone.querySelector('.first_name').textContent = row.first_name;
    table_row_clone.querySelector('.last_name').textContent = row.last_name;
    table_row_clone.querySelector('.student_id').textContent = row.student_id;
    table_row_clone.querySelector('.grade').value = row.grade;
    
    // Dynamically sets POST form names
    const idInput = table_row_clone.querySelector('.student_id_input');
    idInput.value = row.student_id;
    idInput.name = `grades[${index}][student_id]`;
    const gradeSelect = table_row_clone.querySelector('.grade');
    gradeSelect.value = row.grade;
    gradeSelect.name = `grades[${index}][grade]`;

    // Appends new row
    table_body.appendChild(table_row_clone);
}
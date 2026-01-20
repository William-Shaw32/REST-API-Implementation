// This is the frontend js file for dynamically printing the courses in the student summary

// DOM elements
const course_template = document.getElementById('student_summary_template');
const course_list = document.getElementById('student_summary_list');

// Parses url
const params = new URLSearchParams(window.location.search);
const student_id = params.get("student_id");

if(student_id !== null)
{
    // Read all courses query
    fetch(`/students/summary?student_id=${student_id}`)
        .then(res => res.json())
        .then(data => 
            {
                runStudentSummaryFormHandler(data.message, data.error); 
                if (!data.error)
                    populatePage(data.join_data);
            })
        .catch(err => handleError(err));
}

// Error function
function handleError(err)
{
    console.error(err);
}

// Function to populate the forms with course info
function populatePage(rows)
{
    // Sets student info DOMs
    document.getElementById('first_name_out').textContent = rows[0].first_name;
    document.getElementById('last_name_out').textContent = rows[0].last_name;
    document.getElementById('student_id_out').textContent = rows[0].student_id
    for(let i = 0; i < rows.length; i++)
    {
        populateCourseListing(rows[i]);
    }
}

// Function to populate a single form with course info
function populateCourseListing(row)
{
    const course_clone = course_template.content.cloneNode(true);
    course_clone.querySelector('.course_code').textContent = row.course_code;
    course_clone.querySelector('.course_name').textContent = row.course_name;
    course_list.appendChild(course_clone);
}
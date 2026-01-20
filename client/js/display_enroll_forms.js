// This is the frontend js file for dynamically printing the enrollment forms

// DOM elements
const form_template = document.getElementById('enroll_form_template');
const forms_container = document.getElementById('enroll_forms_container');

// Read all courses query
fetch('/courses/all')
    .then(res => res.json())
    .then(data => {populateForms(data); runEnrollFormHandler();})
    .catch(err => handleError(err));

// Error function
function handleError(err)
{
    console.error(err);
}

// Function to populate the forms with course info
function populateForms(courses)
{
    for(let i = 0; i < courses.length; i++)
    {
        populateForm(courses[i]);
    }
}

// Function to populate a single form with course info
function populateForm(course)
{
    const form_clone = form_template.content.cloneNode(true);
    form_clone.querySelector('.course_code').textContent = course.course_code;
    form_clone.querySelector('.course_name').textContent = course.course_name;
    form_clone.querySelector('input[name="course_id"]').value = course.course_id;
    forms_container.appendChild(form_clone);
}
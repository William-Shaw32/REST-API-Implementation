// This is the frontend js file for handling enrollment forms, validating their input, and returning a status message

function runEnrollFormHandler()
{
    // Parses url
    const params = new URLSearchParams(window.location.search);
    const error_message = params.get('error_message');
    const success_message = params.get('success_message');
    const course_id = params.get('course_id');

    // For navigating to the page normally
    if (course_id === null)
        return;

    // Finds the corresponding message box
    const hiddenInput = document.querySelector(`.course_id[value="${course_id}"]`);
    const form = hiddenInput.closest('form');
    const msg_div = form.querySelector('.msg_div');

    // Displays error message
    if (error_message !== null)
    {
        msg_div.textContent = error_message;
        msg_div.style.color = 'red';
    }
    // Displays success message
    else if (success_message !== null)
    {
        msg_div.textContent = success_message;
        msg_div.style.color = 'green';
    }    
}
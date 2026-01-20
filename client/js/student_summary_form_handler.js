// This is the frontend js file for handling the student summary form, validating input, and returning a status message

function runStudentSummaryFormHandler(success_message, error_message)
{
    // Gets the message box
    const msg_div = document.getElementById('msg_div');

    // Displays error message
    if (error_message)
    {
        msg_div.textContent = error_message;
        msg_div.style.color = 'red';
    }
    // Displays success message
    else if (success_message)
    {
        msg_div.textContent = success_message;
        msg_div.style.color = 'green';
    }    
}
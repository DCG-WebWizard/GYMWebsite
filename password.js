// password.js

document.addEventListener('DOMContentLoaded', function() {
    // Get the form element
    const form = document.getElementById('forgetPasswordForm');
    
    // Add an event listener for the form submission
    form.addEventListener('submit', function(event) {
        // Prevent the default form submission behavior
        event.preventDefault();
        
        // Get the email input value
        const email = document.getElementById('email').value;
        
        // Simulate a form submission process
        // You could add your AJAX call or other logic here

        // For now, just display a success message
        const messageElement = document.getElementById('message');
        if (email) {
            messageElement.textContent = `A password reset link has been sent to ${email}.`;
            messageElement.style.color = 'white'; // Success message in green
        } else {
            messageElement.textContent = 'Please enter a valid email address.';
            messageElement.style.color = 'red'; // Error message in red
        }
    });
});

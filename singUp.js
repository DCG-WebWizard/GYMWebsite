function validateForm() {
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('error');

    // Simple validation logic
    if (username.length < 3) {
        errorElement.textContent = "Username must be at least 3 characters long.";
        return false;
    }
    if (password.length < 6) {
        errorElement.textContent = "Password must be at least 6 characters long.";
        return false;
    }

    errorElement.textContent = "";
    alert('Form submitted successfully!');
    return true;
}

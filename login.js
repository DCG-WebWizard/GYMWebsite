
function validateForm() {
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;

    // Basic validation rules
    if (!email || !validateEmail(email)) {
        alert('Please enter a valid email address.');
        return false;
    }

    if (!password) {
        alert('Please enter your password.');
        return false;
    }

    // Form is valid
    return true;
}

function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

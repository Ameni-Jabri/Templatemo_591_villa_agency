// Function to handle login process
function login() {
    // Prevent the form from being submitted
    event.preventDefault();

    // Get the values from the input fields
    const email = document.getElementById('Email').value;
    const password = document.getElementById('PWD').value;
    const checkError = document.getElementById('checkError');

    // Basic validation
    if (!email || !password) {
        checkError.textContent = "Please fill in both fields.";
        return;
    }

    // Simulate a login process (you can replace this with your actual login logic)
    if (email === "test@example.com" && password === "password") {
        alert("Login successful!"); // You can redirect the user here
        // Redirect to another page or perform further actions
    } else {
        checkError.textContent = "Invalid email or password."; // Show error message
    }
}

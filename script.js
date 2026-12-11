const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Password does not match!");
        return;
    }

    alert("Registration Successful!");

    document.getElementById("result").innerHTML =
        "Name: " + name + "<br>" +
        "Email: " + email;

});
// variables
let submitButton = document.getElementById("submit-button");
let fullname = document.getElementById("fullname");
let email = document.getElementById("email");
let message = document.getElementById("message");

// email pattern
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm() {

let data = {};
let errors = [];

// FULL NAME
if (fullname.value === "") {
errors.push("Full name is missing");
} else {
data.fullname = fullname.value;
}

// EMAIL
if (email.value === "") {
errors.push("Email is missing");
} else if (!emailPattern.test(email.value)) {
errors.push("Invalid email");
} else {
data.email = email.value;
}

// MESSAGE
if (message.value === "") {
errors.push("Message is missing");
} else {
data.message = message.value;
}

// OUTPUT
if (errors.length > 0) {
console.log(errors);
} else {
console.log(data);

// clear form
fullname.value = "";
email.value = "";
message.value = "";
}

}

// click event
submitButton.addEventListener("click", validateForm);

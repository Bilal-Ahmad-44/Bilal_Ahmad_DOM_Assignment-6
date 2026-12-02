// Select form and input fields

const form = document.getElementById("myForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const error = document.getElementById("error");

// Form Submit Event

form.addEventListener("submit", function (event) {
  //=============== Task 1: Prevent page reload===============
  event.preventDefault();

  //=============== Task 2: Name Validation
  if (nameInput.value.trim() === "") {
    error.textContent = "Name is required";
    return;
  }

  //=============== Task 3: Email Validation =============

  if (!emailInput.value.includes("@")) {
    error.innerText = "Invalid Email";
    return;
  }

  //=============== Task 4: Password Length Check ===============
  if (passwordInput.value.length < 6) {
    error.textContent = "Password must be at least 6 characters";

    return;
  }

  //=============== Task 5: Success Message ===============
  error.textContent = "Form Submitted Successfully";

  error.style.color = "green";
});

//=============== Clear error when input changes ===============

nameInput.addEventListener("input", clearError);
emailInput.addEventListener("input", clearError);
passwordInput.addEventListener("input", clearError);

function clearError() {
  error.textContent = "";
}

// ============================== Task 6: Reset Form ===============

form.addEventListener("reset", function () {
  error.textContent = "";
});

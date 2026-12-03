// DOM elements for form, validation messages, and submission state
const heading = document.querySelector("h1");
const signInForm = document.querySelector(".sign-in-form");
const userNameInput = document.getElementById("name");
const userEmailInput = document.getElementById("email");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const successMessage = document.getElementById("success-message");
const submitButton = document.querySelector("button[type='submit']");
const formInputFields = [userNameInput, userEmailInput, document.querySelector("label[for='name']"), document.querySelector("label[for='email']")];

signInForm.addEventListener("submit", (event) => {
    event.preventDefault();
    // Clear previous feedback before validating    
    const userName = userNameInput.value.trim();
    const userEmail = userEmailInput.value.trim();

    nameError.textContent = "";
    emailError.textContent = "";
    successMessage.textContent = "";
    // Validate name and email inputs
    if (!/\p{L}/u.test(userName)) {
        nameError.textContent = "Name must contain at least one letter.";
        shakeInput(userNameInput);
        return;
    }

    if (userName.length < 2) {
        nameError.textContent = "Name must have at least 2 characters.";
        shakeInput(userNameInput);
        return;
    }

    if (userEmail.length === 0) {
        emailError.textContent = "Email is required.";
        shakeInput(userEmailInput);
        return;
    }

    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(userEmail)) {
        emailError.textContent = "Invalid email format.";
        shakeInput(userEmailInput);
        return;
    }
    // Switch form to success state
    successMessage.innerHTML = `Great, ${userName}! <br> Fresh updates are heading to your inbox soon :)`;
    signInForm.reset();
    submitButton.classList.add("is-hidden");
    formInputFields.forEach((input) => input.classList.add("is-hidden"));
    signInForm.classList.add("no-frame");
    heading.classList.add("is-hidden");
    successMessage.classList.add("is-visible");
});
// Trigger shake animation and clean up the class once it finishes
function shakeInput(input) {
    input.classList.add("input-shake");

    input.addEventListener("animationend", () => {
        input.classList.remove("input-shake");
    }, { once: true });
}
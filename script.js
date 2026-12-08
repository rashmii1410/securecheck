
const passwordInput = document.getElementById("password");
const analyzeBtn = document.getElementById("analyzeBtn");
const toggleBtn = document.getElementById("togglePassword");

const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");
const message = document.getElementById("message");

// Show or hide password
toggleBtn.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleBtn.textContent = "Show";
    }
});

// Analyze password
analyzeBtn.addEventListener("click", checkPassword);

function checkPassword() {

    const password = passwordInput.value;

    const checks = {
        length: password.length >= 8,
        longLength: password.length >= 12,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9\s]/.test(password)
    };

    // Update checklist
    Object.keys(checks).forEach(function (key) {
        const item = document.getElementById(key);
        item.classList.toggle("met", checks[key]);
    });

    if (password.length === 0) {
        strengthText.textContent = "Not analyzed";
        strengthFill.style.width = "0%";
        message.textContent = "Please enter a sample password.";
        return;
    }

    // Calculate score
    let score = Object.values(checks).filter(Boolean).length;

    if (score <= 2) {
        strengthText.textContent = "Weak";
        strengthFill.style.width = "33%";
        strengthFill.style.background = "#ff5555";
        message.textContent =
            "Try adding more characters and different character types.";

    } else if (score <= 4) {
        strengthText.textContent = "Medium";
        strengthFill.style.width = "66%";
        strengthFill.style.background = "#ffbd45";
        message.textContent =
            "Good start! Improve the missing security requirements.";

    } else {
        strengthText.textContent = "Strong";
        strengthFill.style.width = "100%";
        strengthFill.style.background = "#36d69b";
        message.textContent =
            "All six basic checks passed. Great work!";
    }
}


const form = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const yearInput = document.getElementById("year");
const termsInput = document.getElementById("terms");

const successMessage = document.getElementById("successMessage");
const summary = document.getElementById("summary");

let submitted = false;

function showError(field, errorId, message) {
    const error = document.getElementById(errorId);

    error.textContent = message ? "⚠ " + message : "";

    if (field) {
        field.setAttribute("aria-invalid", message ? "true" : "false");
    }
}

function validateName() {
    if (nameInput.value.trim() === "") {
        showError(nameInput, "nameError", "Name is required");
        return false;
    }

    showError(nameInput, "nameError", "");
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();

    const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;

    if (value === "") {
        showError(emailInput, "emailError", "Email is required");
        return false;
    }

    if (!emailPattern.test(value)) {
        showError(emailInput, "emailError", "Enter a valid email address");
        return false;
    }

    emailInput.value = value;
    showError(emailInput, "emailError", "");
    return true;
}

function validatePhone() {
    const value = phoneInput.value;

    if (value === "") {
        showError(phoneInput, "phoneError", "Phone is required");
        return false;
    }

    if (!/^\d{10}$/.test(value)) {
        showError(phoneInput, "phoneError", "Enter exactly 10 digits without spaces");
        return false;
    }

    showError(phoneInput, "phoneError", "");
    return true;
}

function validateYear() {
    if (yearInput.value === "") {
        showError(yearInput, "yearError", "Choose your year of study");
        return false;
    }

    showError(yearInput, "yearError", "");
    return true;
}

function validateWorkshop() {
    const selected = document.querySelector(
        'input[name="workshop"]:checked'
    );

    const group = document.getElementById("workshopGroup");

    if (!selected) {
        showError(group, "workshopError", "Choose a workshop");
        return false;
    }

    showError(group, "workshopError", "");
    return true;
}

function validateTerms() {
    if (!termsInput.checked) {
        showError(termsInput, "termsError", "Please accept the terms");
        return false;
    }

    showError(termsInput, "termsError", "");
    return true;
}

function validateForm() {
    const a = validateName();
    const b = validateEmail();
    const c = validatePhone();
    const d = validateYear();
    const e = validateWorkshop();
    const f = validateTerms();

    return a && b && c && d && e && f;
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    submitted = true;

    if (!validateForm()) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');

        if (firstInvalid) {
            if (firstInvalid.tagName === "FIELDSET") {
                firstInvalid.querySelector('input[type="radio"]').focus();
            } else {
                firstInvalid.focus();
            }
        }

        return;
    }

    const selectedWorkshop = document.querySelector(
        'input[name="workshop"]:checked'
    ).value;

    summary.innerHTML = `
        <p><strong>Name:</strong> ${escapeHTML(nameInput.value.trim())}</p>
        <p><strong>Email:</strong> ${escapeHTML(emailInput.value.trim())}</p>
        <p><strong>Phone:</strong> ${escapeHTML(phoneInput.value)}</p>
        <p><strong>Year:</strong> ${escapeHTML(yearInput.value)}</p>
        <p><strong>Workshop:</strong> ${escapeHTML(selectedWorkshop)}</p>
        <p><strong>Terms:</strong> Accepted ✓</p>
    `;

    form.hidden = true;
    successMessage.hidden = false;
    successMessage.focus();
});

nameInput.addEventListener("input", function() {
    if (submitted) validateName();
});

emailInput.addEventListener("input", function() {
    if (submitted) validateEmail();
});

phoneInput.addEventListener("input", function() {
    if (submitted) validatePhone();
});

yearInput.addEventListener("change", function() {
    if (submitted) validateYear();
});

document.querySelectorAll('input[name="workshop"]').forEach(function(radio) {
    radio.addEventListener("change", function() {
        if (submitted) validateWorkshop();
    });
});

termsInput.addEventListener("change", function() {
    if (submitted) validateTerms();
});

document.getElementById("registerAgain").addEventListener("click", function() {
    form.reset();

    submitted = false;
    form.hidden = false;
    successMessage.hidden = true;

    form.querySelectorAll('[aria-invalid]').forEach(function(field) {
        field.setAttribute("aria-invalid", "false");
    });

    document.querySelectorAll(".error").forEach(function(error) {
        error.textContent = "";
    });

    nameInput.focus();
});

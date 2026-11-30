
const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get user input
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please complete all fields.";

        formMessage.style.color = "#ffb36b";

        return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email.";

        formMessage.style.color = "#ffb36b";

        return;
    }

    // Display confirmation
    formMessage.textContent =
        "Your details are valid! Message sending will be enabled soon.";

    formMessage.style.color = "#c6f36b";

    // Reset form
    contactForm.reset();

});

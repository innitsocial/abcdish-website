const form = document.getElementById("joinForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;

    if (!email) {
        message.textContent = "Please enter your email.";
        return;
    }

    message.textContent = "Thank you! You are on the ABCDish early access list.";
    form.reset();
});
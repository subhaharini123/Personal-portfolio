
// 1. Say Hello Button

const helloBtn = document.createElement("button");

helloBtn.textContent = "Say Hello";
helloBtn.id = "helloBtn";

document.getElementById("home").appendChild(helloBtn);

helloBtn.addEventListener("click", function() {
    alert("Hello! Welcome to my Portfolio 😊");
});


// 2. Automatic Current Year

const year = new Date().getFullYear();

document.querySelector("footer p").textContent =
    "© " + year + " My Portfolio. All Rights Reserved.";


// 3. Contact Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const status = document.getElementById("formStatus");

    status.textContent =
        "Thank you, " + name + "! Your form is ready.";

    contactForm.reset();

});

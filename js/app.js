const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

/* Contact form only runs if the form exists */
const form = document.getElementById("contactForm");
const message = document.getElementById("form-message");

if (form && message) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const lastname = document.getElementById("lastname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const text = document.getElementById("message").value.trim();

    if (!name || !lastname || !phone || !email || !text) {
      message.textContent = "Please fill all the fields.";
      message.className = "form-message error";
      return;
    }

    message.textContent = "Message sent successfully!";
    message.className = "form-message success";

    form.reset();
  });
}
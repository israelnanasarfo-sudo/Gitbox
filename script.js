// 1. Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// 2. Light/dark theme saved in localStorage
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

themeToggle.addEventListener("click", function () {
  const isLight = document.body.classList.toggle("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// 3. Contact form validation (only on pages that have the form)
const form = document.getElementById("contactForm");

if (form) {
  const fields = [
    { id: "name", error: "Please enter your name." },
    { id: "email", error: "Please enter a valid email address." },
    { id: "message", error: "Please write a message of at least 10 characters." }
  ];

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let valid = true;
    document.getElementById("formSuccess").textContent = "";

    fields.forEach(function (field) {
      const input = document.getElementById(field.id);
      const errorBox = document.getElementById(field.id + "Error");
      const value = input.value.trim();
      let ok = value !== "";

      if (field.id === "email") {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      }
      if (field.id === "message") {
        ok = value.length >= 10;
      }

      input.classList.toggle("invalid", !ok);
      errorBox.textContent = ok ? "" : field.error;
      if (!ok) valid = false;
    });

    if (valid) {
      document.getElementById("formSuccess").textContent =
        "Thanks! Your message is ready to send.";
      form.reset();
    }
  });
}

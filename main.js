const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", nav.classList.contains("open"));
  });
}

const filterButtons = document.querySelectorAll(".filter");
const items = document.querySelectorAll(".item");
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    const drop = button.dataset.filter;
    items.forEach(function (item) {
      if (drop === "all" || item.dataset.drop === drop) {
        item.classList.remove("hide");
      } else {
        item.classList.add("hide");
      }
    });
  });
});

const form = document.getElementById("request-form");
const statusText = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const problems = [];
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      if (field.name === "_gotcha" || field.type === "hidden") return;
      const bad = !field.checkValidity();
      field.setAttribute("aria-invalid", bad);
      if (bad) {
        if (field.id === "details") {
          problems.push("Project details needs at least 20 characters");
        } else if (field.id === "consent") {
          problems.push("check the box at the bottom");
        } else if (field.type === "email") {
          problems.push("enter a valid email");
        } else {
          problems.push("fill in " + form.querySelector('label[for="' + field.id + '"]').textContent.replace("*", "").trim());
        }
      }
    });
    if (problems.length > 0) {
      statusText.textContent = "Please fix the fields in red: " + problems.join(", ") + ".";
      statusText.className = "err";
      return;
    }

    if (form.action.includes("YOUR_FORM_ID")) {
      statusText.textContent = "Demo mode: the form isn't connected to Formspree yet.";
      statusText.className = "err";
      return;
    }

    statusText.textContent = "Sending...";
    statusText.className = "";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (response) {
        if (response.ok) {
          form.reset();
          statusText.textContent = "Thanks! We got your request and will reply within 2 business days.";
          statusText.className = "ok";
        } else {
          statusText.textContent = "Something went wrong. Please try again or email hello@studio808.example.";
          statusText.className = "err";
        }
      })
      .catch(function () {
        statusText.textContent = "Network error. Please check your connection and try again.";
        statusText.className = "err";
      });
  });
}

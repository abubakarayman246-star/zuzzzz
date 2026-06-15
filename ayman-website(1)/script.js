// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// FAQ accordion
document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-q");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((o) => o.classList.remove("open"));
    if (!isOpen) item.classList.add("open");
  });
});

// Contact form
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get("name") || "").toString().trim();
  status.textContent = `Thanks${name ? ", " + name : ""}! Your message has been received. I'll be in touch shortly.`;
  form.reset();
});

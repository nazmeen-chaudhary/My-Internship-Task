// 1. Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// 2. Highlight the nav link of the section you are viewing
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-links a");

const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

// 3. Typing effect in the hero (change the words to your own)
const words = ["websites", "web apps", "landing pages", "online stores"];
const typed = document.getElementById("typed");
let w = 0, c = 0, deleting = false;

function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; return setTimeout(type, 110); }
  if (!deleting) { deleting = true; return setTimeout(type, 1400); }
  if (c > 0) { c--; return setTimeout(type, 60); }
  deleting = false;
  w = (w + 1) % words.length;
  setTimeout(type, 300);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) type();

// 4. Fill the skill bars when they scroll into view
const fill = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.querySelector(".bar i").style.width = el.dataset.level + "%";
      obs.unobserve(el);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll(".skill").forEach(s => fill.observe(s));

// 5. Contact form validation (demo only: no message is actually sent)
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

function setError(field, msg) {
  form.querySelector(`.error[data-for="${field.id}"]`).textContent = msg;
  field.classList.toggle("invalid", Boolean(msg));
}

form.addEventListener("submit", e => {
  e.preventDefault();
  status.textContent = "";
  let ok = true;

  const { name, email, message } = form.elements;
  setError(name, name.value.trim() ? "" : "Please enter your name.");
  setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? "" : "Please enter a valid email address.");
  setError(message, message.value.trim().length >= 10 ? "" : "Please write at least 10 characters.");

  [name, email, message].forEach(f => { if (f.classList.contains("invalid")) ok = false; });

  if (ok) {
    status.textContent = "Thanks! Your message is ready to send.";
    form.reset();
  }
});

// 6. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

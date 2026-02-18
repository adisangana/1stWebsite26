"use strict";

document.getElementById("year").textContent = new Date().getFullYear();

const toggleBtn = document.getElementById("toggleFacts");
const facts = document.getElementById("facts");

toggleBtn.addEventListener("click", () => {
  const isHidden = facts.hasAttribute("hidden");
  if (isHidden) {
    facts.removeAttribute("hidden");
    toggleBtn.textContent = "Hide quick facts";
    toggleBtn.setAttribute("aria-expanded", "true");
  } else {
    facts.setAttribute("hidden", "");
    toggleBtn.textContent = "Show quick facts";
    toggleBtn.setAttribute("aria-expanded", "false");
  }
});

const form = document.getElementById("fanForm");
const status = document.getElementById("status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "✅ Thanks! Your memory was submitted (demo).";
  form.reset();
});

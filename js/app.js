/**
 * Site 1 — Portfolio.
 * Frontend-only portfolio. Contact form opens the visitor's mail client.
 * All user-facing strings are written with textContent (never innerHTML).
 */
"use strict";

const CONTACT_EMAIL = "bernardm.helmy@gmail.com";

const SKILLS = [
  "HTML5", "CSS3", "JavaScript (ES6+)",
  "Bootstrap 5", "Accessibility (WCAG)", "Responsive design"
];

const PROJECTS = [
  {
    title: "Atelier Store",
    category: "ui",
    blurb: "A curated e-commerce storefront with product filtering, a quick-view modal, a slide-out cart drawer, and a demo checkout flow. Built with HTML, CSS, vanilla JS, and Bootstrap 5.",
    image: "assets/img/atelier-store.webp",
    liveUrl: "https://bernardu47.github.io/atelier-store/",
    codeUrl: "https://github.com/BERNARDU47/atelier-store"
  },
  {
    title: "CineVerse",
    category: "ui",
    blurb: "A movie discovery app with genre filters, sorting, a detail modal with tabs, a watchlist drawer, and a dark/light theme toggle. Pure vanilla JS + Bootstrap 5.",
    image: "assets/img/cineverse.webp",
    liveUrl: "https://bernardu47.github.io/CineVerse/",
    codeUrl: "https://github.com/BERNARDU47/CineVerse"
  }
];

function renderSkills(skills, listElement) {
  const fragment = document.createDocumentFragment();
  for (const skill of skills) {
    const item = document.createElement("li");
    item.textContent = skill;
    fragment.appendChild(item);
  }
  listElement.replaceChildren(fragment);
}

function createProjectCard(project) {
  const column = document.createElement("div");
  column.className = "col-12 col-md-6";

  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.category = project.category;

  const thumb = document.createElement("img");
  thumb.src = project.image;
  thumb.alt = `${project.title} screenshot`;
  thumb.className = "project-thumb";
  thumb.loading = "lazy";

  const body = document.createElement("div");
  body.className = "project-body";

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = project.category;

  const heading = document.createElement("h3");
  heading.textContent = project.title;

  const blurb = document.createElement("p");
  blurb.className = "blurb";
  blurb.textContent = project.blurb;

  const links = document.createElement("div");
  links.className = "project-links";

  const liveLink = document.createElement("a");
  liveLink.href = project.liveUrl;
  liveLink.target = "_blank";
  liveLink.rel = "noopener noreferrer";
  liveLink.textContent = "Live demo ↗";

  const codeLink = document.createElement("a");
  codeLink.href = project.codeUrl;
  codeLink.target = "_blank";
  codeLink.rel = "noopener noreferrer";
  codeLink.textContent = "Code ↗";

  links.append(liveLink, codeLink);
  body.append(tag, heading, blurb, links);
  card.append(thumb, body);
  column.appendChild(card);
  return column;
}

function renderProjects(projects, gridElement) {
  const fragment = document.createDocumentFragment();
  for (const project of projects) {
    fragment.appendChild(createProjectCard(project));
  }
  gridElement.replaceChildren(fragment);
}

function applyProjectFilter(selectedCategory, gridElement) {
  const cards = gridElement.querySelectorAll(".project-card");
  for (const card of cards) {
    const matches = selectedCategory === "all" || card.dataset.category === selectedCategory;
    card.parentElement.hidden = !matches;
  }
}

function wireFilterButtons(gridElement) {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      button.classList.add("is-active");
      applyProjectFilter(button.dataset.filter, gridElement);
    });
  });
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidName(value) { return value.trim().length >= 1 && value.trim().length <= 80; }
function isValidEmail(value) { return EMAIL_PATTERN.test(value.trim()) && value.length <= 120; }
function isValidMessage(value) { return value.trim().length >= 1 && value.trim().length <= 500; }

function setFieldValidity(input, valid) {
  input.classList.toggle("is-invalid", !valid);
  input.classList.toggle("is-valid", valid);
}

function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const nameInput = form.querySelector("#contact-name");
  const emailInput = form.querySelector("#contact-email");
  const messageInput = form.querySelector("#contact-message");
  const status = form.querySelector("#form-status");

  const nameOk = isValidName(nameInput.value);
  const emailOk = isValidEmail(emailInput.value);
  const messageOk = isValidMessage(messageInput.value);

  setFieldValidity(nameInput, nameOk);
  setFieldValidity(emailInput, emailOk);
  setFieldValidity(messageInput, messageOk);

  if (!nameOk || !emailOk || !messageOk) {
    status.textContent = "Please fix the highlighted fields.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio contact from ${nameInput.value.trim()}`);
  const body = encodeURIComponent(`${messageInput.value.trim()}\n\n— ${nameInput.value.trim()} (${emailInput.value.trim()})`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  status.textContent = "Opening your email client…";
  form.reset();
  [nameInput, emailInput, messageInput].forEach((el) => el.classList.remove("is-valid", "is-invalid"));
}

function setFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function init() {
  const skillsList = document.getElementById("skills-list");
  const projectsGrid = document.getElementById("projects-grid");
  const contactForm = document.getElementById("contact-form");

  if (skillsList) renderSkills(SKILLS, skillsList);
  if (projectsGrid) {
    renderProjects(PROJECTS, projectsGrid);
    wireFilterButtons(projectsGrid);
  }
  if (contactForm) contactForm.addEventListener("submit", handleContactSubmit);

  setFooterYear();
}

document.addEventListener("DOMContentLoaded", init);
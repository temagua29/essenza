"use strict";

const config = window.ESSENZA_CONFIG;
const form = document.querySelector("#appointment-form");
const fields = form.elements;
const preview = document.querySelector("#message-dialog");
const privacy = document.querySelector("#privacy-dialog");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const mobile = matchMedia("(max-width: 850px)");
const nav = document.querySelector("#nav");
const toggle = document.querySelector(".menu-toggle");
const liveContact = !config.demo && /^[1-9]\d{7,14}$/.test(config.whatsappNumber);

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
}

function syncMenu() {
  toggle.hidden = !mobile.matches;
  setMenu(false);
}

document.documentElement.classList.add("js");
syncMenu();
mobile.addEventListener("change", syncMenu);
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

function whatsappUrl(message) {
  return "https://wa.me/" + config.whatsappNumber + "?text=" + encodeURIComponent(message);
}

function showMessage(message) {
  preview.querySelector("pre").textContent = message;
  preview.showModal();
}

function contactMessage(treatment) {
  return "Olá, " + config.clinicName + "! " + (treatment
    ? "Tenho interesse em " + treatment.toLocaleLowerCase("pt-BR") + " e gostaria de informações sobre uma avaliação."
    : "Gostaria de informações sobre como agendar uma avaliação.");
}

document.querySelectorAll("[data-contact], [data-treatment]").forEach(link => {
  const treatment = link.dataset.treatment;
  const message = contactMessage(treatment);
  if (liveContact) {
    link.href = whatsappUrl(message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return;
  }

  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (treatment) fields.treatment.value = treatment;
    showMessage(message);
  });
});

function phoneDigits(value) {
  const digits = value.replace(/\D/g, "");
  return (digits.length === 12 || digits.length === 13) && digits.startsWith("55")
    ? digits.slice(2)
    : digits;
}

function validateForm() {
  const phone = fields.phone.value.trim();
  const digits = phoneDigits(phone);
  const validPhone = /^[+\d() .-]+$/.test(phone) && /^[1-9]\d[2-9]\d{7,8}$/.test(digits);
  fields.phone.setCustomValidity(phone && !validPhone
    ? "Informe um número brasileiro com DDD, com 10 ou 11 dígitos."
    : "");
  fields.name.setCustomValidity(fields.name.value && fields.name.value.trim().length < 2
    ? "Informe um nome com pelo menos dois caracteres."
    : "");
}

form.addEventListener("input", validateForm);
form.addEventListener("submit", event => {
  event.preventDefault();
  validateForm();
  if (!form.reportValidity()) return;

  const message = [
    "Olá, " + config.clinicName + "! Gostaria de solicitar uma avaliação.",
    "",
    "Nome: " + fields.name.value.trim().replace(/\s+/g, " "),
    "WhatsApp: +55 " + phoneDigits(fields.phone.value),
    "Tratamento de interesse: " + fields.treatment.value,
    "Período de preferência: " + fields.period.value,
    "Autorizo o contato sobre esta solicitação."
  ].join("\n");

  if (liveContact) window.location.assign(whatsappUrl(message));
  else showMessage(message);
});
form.querySelector("[data-form-button]").disabled = false;

const contact = document.querySelector("#business-contact");
function appendContact(value, href) {
  if (!value) return;
  const paragraph = document.createElement("p");
  const element = href ? document.createElement("a") : paragraph;
  element.textContent = value;
  if (href) {
    element.href = href;
    paragraph.append(element);
  }
  contact.append(paragraph);
}

if (liveContact) {
  document.querySelectorAll("[data-demo]").forEach(element => { element.hidden = true; });
  contact.replaceChildren();
  appendContact(config.displayPhone || "+" + config.whatsappNumber, "tel:+" + config.whatsappNumber);
}
appendContact(config.email, config.email ? "mailto:" + config.email : "");
appendContact(config.address);
config.hours.forEach(hours => appendContact(hours));

const privacyCopy = [
  "O formulário utiliza nome, telefone, opção de tratamento e preferência de período para preparar a solicitação de avaliação. Evite incluir informações clínicas.",
  liveContact
    ? "Ao abrir o WhatsApp, os dados da solicitação são encaminhados ao serviço para compor a mensagem. Você escolhe se deseja enviá-la. A clínica usa a mensagem recebida para responder à solicitação."
    : "No modo demonstrativo, use dados fictícios. A prévia é montada no seu navegador e os campos do formulário não são enviados pelo site.",
  "Esta página não usa cookies de análise nem armazena os campos do formulário em um banco de dados.",
  config.privacyEmail ? "Para solicitar informações sobre seus dados, escreva para " + config.privacyEmail + "." : ""
];
privacyCopy.filter(Boolean).forEach(copy => {
  const paragraph = document.createElement("p");
  paragraph.textContent = copy;
  privacy.querySelector("#privacy-content").append(paragraph);
});

document.querySelectorAll("[data-privacy]").forEach(link => {
  if (liveContact && config.privacyPolicyUrl) link.href = config.privacyPolicyUrl;
  else link.addEventListener("click", event => {
    event.preventDefault();
    privacy.showModal();
  });
});
preview.addEventListener("close", () => { preview.querySelector("pre").textContent = ""; });

const track = document.querySelector(".gallery-track");
const figures = Array.from(track.querySelectorAll("figure"));
const controls = document.querySelector(".gallery-controls");
const status = document.querySelector(".gallery-status");
let active = 0;

function slideTo(index) {
  active = (index + figures.length) % figures.length;
  figures.forEach((figure, position) => { figure.hidden = position !== active; });
  const caption = figures[active].querySelector("figcaption").textContent;
  status.textContent = (active + 1) + " de " + figures.length + " · " + caption;
}

controls.hidden = false;
track.setAttribute("role", "group");
slideTo(0);
controls.addEventListener("click", event => {
  const button = event.target.closest("[data-gallery]");
  if (button) slideTo(active + Number(button.dataset.gallery));
});

document.querySelector(".gallery").addEventListener("keydown", event => {
  const destinations = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: figures.length - 1 };
  if (!Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  slideTo(destinations[event.key]);
});

let touchStart;
track.addEventListener("touchstart", event => { touchStart = event.changedTouches[0]; }, { passive: true });
track.addEventListener("touchend", event => {
  if (!touchStart) return;
  const end = event.changedTouches[0];
  const distance = end.clientX - touchStart.clientX;
  if (Math.abs(distance) > 55 && Math.abs(distance) > Math.abs(end.clientY - touchStart.clientY)) {
    slideTo(active + (distance < 0 ? 1 : -1));
  }
  touchStart = null;
}, { passive: true });

if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add("is-visible");
      observer.unobserve(target);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
}

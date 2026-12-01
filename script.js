document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initUniversityFilters();
  initUniversityQuickSelect();
  initFaqAccordion();
  initConsultationForm();
});

function initMobileNav() {
  const toggleBtn = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!toggleBtn || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Abrir menú de navegación");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

function initUniversityFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".uni-card");
  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn === button));
      });

      cards.forEach((card) => {
        const matches = target === "all" || card.dataset.region === target;
        card.hidden = !matches;
      });
    });
  });
}

function initUniversityQuickSelect() {
  const selectButtons = document.querySelectorAll(".js-select-uni");
  const uniSelect = document.getElementById("universidad");
  const consultaSection = document.getElementById("consulta");
  const nombreInput = document.getElementById("nombre");
  const form = document.getElementById("consulta-form");
  const confirmation = document.getElementById("form-confirmation");

  if (!selectButtons.length || !uniSelect || !consultaSection) return;

  selectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const uni = button.dataset.uni;
      if (!uni) return;

      if (confirmation && form && !confirmation.hidden) {
        confirmation.hidden = true;
        form.hidden = false;
      }

      uniSelect.value = uni;
      uniSelect.dispatchEvent(new Event("change", { bubbles: true }));

      consultaSection.scrollIntoView({ behavior: "smooth" });
      if (nombreInput) {
        nombreInput.focus({ preventScroll: true });
      }
    });
  });
}

function initFaqAccordion() {
  const triggers = document.querySelectorAll(".faq-trigger");
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const targetPanel = panelId ? document.getElementById(panelId) : null;
      if (!targetPanel) return;

      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      triggers.forEach((otherTrigger) => {
        const otherPanelId = otherTrigger.getAttribute("aria-controls");
        const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
        otherTrigger.setAttribute("aria-expanded", "false");
        const otherIcon = otherTrigger.querySelector(".faq-icon");
        if (otherIcon) otherIcon.textContent = "+";
        if (otherPanel) otherPanel.hidden = true;
      });

      if (!isExpanded) {
        trigger.setAttribute("aria-expanded", "true");
        const icon = trigger.querySelector(".faq-icon");
        if (icon) icon.textContent = "−";
        targetPanel.hidden = false;
      }
    });
  });
}

function initConsultationForm() {
  const form = document.getElementById("consulta-form");
  const confirmation = document.getElementById("form-confirmation");
  const resetBtn = document.getElementById("nueva-consulta");

  if (!form || !confirmation) return;

  const fields = {
    nombre: document.getElementById("nombre"),
    email: document.getElementById("email"),
    telefono: document.getElementById("telefono"),
    universidad: document.getElementById("universidad"),
    etapa: document.getElementById("etapa"),
    mensaje: document.getElementById("mensaje"),
    acepto: document.getElementById("acepto")
  };

  const confirmNombre = document.getElementById("confirm-nombre");
  const confirmUniversidad = document.getElementById("confirm-universidad");
  const confirmEmail = document.getElementById("confirm-email");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneAllowedRegex = /^[+\d\s()-]+$/;

  const setFieldError = (fieldName, message) => {
    const input = fields[fieldName];
    const errorEl = document.getElementById(`error-${fieldName}`);
    if (!input || !errorEl) return;

    errorEl.textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  };

  const validateField = (fieldName) => {
    const input = fields[fieldName];
    if (!input) return true;

    let errorMessage = "";

    switch (fieldName) {
      case "nombre": {
        const value = input.value.trim();
        if (!value) {
          errorMessage = "Ingresa tu nombre y apellido.";
        } else if (value.length < 3) {
          errorMessage = "El nombre debe tener al menos 3 caracteres.";
        }
        break;
      }
      case "email": {
        const value = input.value.trim();
        if (!value) {
          errorMessage = "Ingresa un correo electrónico de contacto.";
        } else if (!emailRegex.test(value)) {
          errorMessage = "Ingresa un correo electrónico válido (ejemplo@dominio.com).";
        }
        break;
      }
      case "telefono": {
        const value = input.value.trim();
        if (value) {
          const digits = value.replace(/\D/g, "");
          if (!phoneAllowedRegex.test(value) || digits.length < 7 || digits.length > 15) {
            errorMessage = "Ingresa un número válido de 7 a 15 dígitos (ej. +51 999 888 777).";
          }
        }
        break;
      }
      case "universidad": {
        if (!input.value) {
          errorMessage = "Selecciona una universidad o indica que aún no decides.";
        }
        break;
      }
      case "etapa": {
        if (!input.value) {
          errorMessage = "Selecciona la etapa en la que te encuentras.";
        }
        break;
      }
      case "mensaje": {
        const value = input.value.trim();
        if (!value) {
          errorMessage = "Cuéntanos brevemente tu carrera o duda principal.";
        } else if (value.length < 15) {
          errorMessage = "Escribe al menos 15 caracteres para poder orientarte mejor.";
        }
        break;
      }
      case "acepto": {
        if (!input.checked) {
          errorMessage = "Debes confirmar este casillero para registrar tu consulta.";
        }
        break;
      }
      default:
        break;
    }

    setFieldError(fieldName, errorMessage);
    return errorMessage === "";
  };

  Object.entries(fields).forEach(([fieldName, input]) => {
    if (!input) return;
    const eventType = input.tagName === "SELECT" || input.type === "checkbox" ? "change" : "input";

    input.addEventListener(eventType, () => {
      if (input.getAttribute("aria-invalid") === "true" || fieldName === "universidad") {
        validateField(fieldName);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const order = ["nombre", "email", "telefono", "universidad", "etapa", "mensaje", "acepto"];
    let firstInvalid = null;

    order.forEach((fieldName) => {
      const valid = validateField(fieldName);
      if (!valid && !firstInvalid) {
        firstInvalid = fields[fieldName];
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    if (confirmNombre) confirmNombre.textContent = fields.nombre.value.trim();
    if (confirmUniversidad) confirmUniversidad.textContent = fields.universidad.value;
    if (confirmEmail) confirmEmail.textContent = fields.email.value.trim();

    form.hidden = true;
    confirmation.hidden = false;
    confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
    confirmation.focus();
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      Object.keys(fields).forEach((fieldName) => setFieldError(fieldName, ""));
      confirmation.hidden = true;
      form.hidden = false;
      if (fields.nombre) {
        fields.nombre.focus();
      }
    });
  }
}

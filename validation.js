const form = document.getElementById("order-form");
const statusBox = document.getElementById("form-status");

const fields = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  eventDate: document.getElementById("event-date"),
  guests: document.getElementById("guests"),
  product: document.getElementById("product"),
  notes: document.getElementById("notes")
};

const errorEls = {
  name: document.getElementById("name-error"),
  email: document.getElementById("email-error"),
  phone: document.getElementById("phone-error"),
  eventDate: document.getElementById("date-error"),
  guests: document.getElementById("guests-error"),
  product: document.getElementById("product-error"),
  notes: document.getElementById("notes-error")
};

const baseInputClass = "w-full rounded-xl border bg-white px-4 py-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f5e4a]";
const neutralClass = `${baseInputClass} border-[#d7cab7]`;
const invalidClass = `${baseInputClass} border-[#dc2626]`;
const validClass = `${baseInputClass} border-[#16a34a]`;

function minimumDateString() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  now.setDate(now.getDate() + 3);
  return now.toISOString().split("T")[0];
}

function setStatusError() {
  statusBox.textContent = "Revisa los campos marcados y corrige los errores antes de enviar.";
  statusBox.className = "rounded-2xl bg-[#ffe8e2] p-4 text-sm font-semibold text-[#7c1f1f]";
}

function setStatusSuccess() {
  statusBox.textContent = "¡Tu pedido ha sido recibido! Nos pondremos en contacto contigo en menos de 24 horas.";
  statusBox.className = "rounded-2xl bg-[#e8f7ee] p-4 text-sm font-semibold text-[#1f5f36]";
}

function setNeutralStatus() {
  statusBox.textContent = "Completa todos los campos obligatorios para enviar tu solicitud.";
  statusBox.className = "rounded-2xl bg-[#f6efe5] p-4 text-sm text-[#2f3934]";
}

function setFieldState(field, errorEl, isValid, message) {
  field.className = isValid ? validClass : invalidClass;
  field.setAttribute("aria-invalid", isValid ? "false" : "true");
  errorEl.textContent = isValid ? "" : message;
}

function validateName() {
  const value = fields.name.value.trim();
  const isValid = value.length >= 2;
  setFieldState(
    fields.name,
    errorEls.name,
    isValid,
    "Por favor, introduce tu nombre completo (al menos 2 caracteres)."
  );
  return isValid;
}

function validateEmail() {
  const value = fields.email.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailRegex.test(value);
  setFieldState(
    fields.email,
    errorEls.email,
    isValid,
    "Por favor, introduce una direccion de email valida."
  );
  return isValid;
}

function validatePhone() {
  const value = fields.phone.value.trim();
  const phoneRegex = /^\d{7,15}$/;
  const isValid = phoneRegex.test(value);
  setFieldState(
    fields.phone,
    errorEls.phone,
    isValid,
    "Por favor, introduce un telefono con 7 a 15 digitos."
  );
  return isValid;
}

function validateEventDate() {
  const minDate = minimumDateString();
  fields.eventDate.min = minDate;

  const value = fields.eventDate.value;
  const isValid = Boolean(value) && value >= minDate;

  setFieldState(
    fields.eventDate,
    errorEls.eventDate,
    isValid,
    "Por favor, elige una fecha al menos 3 dias desde hoy."
  );

  return isValid;
}

function validateGuests() {
  const value = Number(fields.guests.value);
  const isValid = Number.isFinite(value) && value >= 5 && value <= 500;
  setFieldState(
    fields.guests,
    errorEls.guests,
    isValid,
    "Por favor, introduce un numero entre 5 y 500."
  );
  return isValid;
}

function validateProduct() {
  const value = fields.product.value;
  const isValid = value === "tarta" || value === "caja-catering" || value === "surtido-pan";
  setFieldState(
    fields.product,
    errorEls.product,
    isValid,
    "Por favor, selecciona un tipo de producto."
  );
  return isValid;
}

function validateNotes() {
  const value = fields.notes.value;
  const isValid = value.length <= 300;
  setFieldState(
    fields.notes,
    errorEls.notes,
    isValid,
    "Las peticiones especiales no pueden superar los 300 caracteres."
  );
  if (value.length === 0) {
    fields.notes.className = neutralClass;
    fields.notes.setAttribute("aria-invalid", "false");
    errorEls.notes.textContent = "";
  }
  return isValid;
}

function validateAll() {
  const results = [
    validateName(),
    validateEmail(),
    validatePhone(),
    validateEventDate(),
    validateGuests(),
    validateProduct(),
    validateNotes()
  ];
  return results.every(Boolean);
}

function bindBlurValidation() {
  fields.name.addEventListener("blur", validateName);
  fields.email.addEventListener("blur", validateEmail);
  fields.phone.addEventListener("blur", validatePhone);
  fields.eventDate.addEventListener("blur", validateEventDate);
  fields.guests.addEventListener("blur", validateGuests);
  fields.product.addEventListener("blur", validateProduct);
  fields.notes.addEventListener("blur", validateNotes);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateAll()) {
    setStatusError();
    return;
  }

  setStatusSuccess();
  form.reset();
  fields.eventDate.min = minimumDateString();
  Object.values(fields).forEach((field) => {
    field.className = neutralClass;
    field.setAttribute("aria-invalid", "false");
  });
  Object.values(errorEls).forEach((errorEl) => {
    errorEl.textContent = "";
  });
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    setNeutralStatus();
    fields.eventDate.min = minimumDateString();
    Object.values(fields).forEach((field) => {
      field.className = neutralClass;
      field.setAttribute("aria-invalid", "false");
    });
    Object.values(errorEls).forEach((errorEl) => {
      errorEl.textContent = "";
    });
  }, 0);
});

fields.eventDate.min = minimumDateString();
Object.values(fields).forEach((field) => {
  field.className = neutralClass;
  field.setAttribute("aria-invalid", "false");
});
bindBlurValidation();

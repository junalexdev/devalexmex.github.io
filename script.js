"use strict";

/* PERSONALIZA AQUÍ. Bootstrap se carga por CDN antes de este archivo.
 * No hace falta compilar ni instalar paquetes. El CDN requiere Internet.
 * WhatsApp: código de país + número, solo dígitos, sin el signo +.
 * Contacto confirmado por Alexander: +52 984 418 2187.
 */
const CONFIG = {
  name: "Alexander",
  whatsappNumber: "529844182187",
  facebook: "https://www.facebook.com/people/Softhard-Mexico/61593063435874/",
  themeStorageKey: "alexander-portfolio-theme"
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const root = document.documentElement;
root.classList.add("js-enabled");

// 1. Tema. Solo se guarda la preferencia visual, nunca los datos del formulario.
const themeButton = $(".theme-toggle");
let chosenTheme = null;
try { chosenTheme = localStorage.getItem(CONFIG.themeStorageKey); } catch { /* Funciona con almacenamiento bloqueado. */ }

function applyTheme(theme) {
  const isLight = theme === "light";
  root.dataset.theme = isLight ? "light" : "dark";
  root.dataset.bsTheme = root.dataset.theme;
  themeButton.setAttribute("aria-label", isLight ? "Activar tema oscuro" : "Activar tema claro");
  themeButton.title = isLight ? "Activar tema oscuro" : "Activar tema claro";
  $('meta[name="theme-color"]').content = isLight ? "#f8fafc" : "#020617";
}

applyTheme(["light", "dark"].includes(chosenTheme) ? chosenTheme : "dark");
themeButton.addEventListener("click", () => {
  chosenTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(chosenTheme);
  try { localStorage.setItem(CONFIG.themeStorageKey, chosenTheme); } catch { /* La preferencia sigue activa en esta visita. */ }
});

// 2. Navegación Bootstrap. Collapse controla el menú; no se duplica su toggle.
const menuButton = $(".menu-toggle");
const navigation = $("#main-navigation");
const menuCollapse = window.bootstrap?.Collapse
  ? window.bootstrap.Collapse.getOrCreateInstance(navigation, { toggle: false })
  : null;

function syncMenuState(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menuButton.classList.toggle("collapsed", !open);
}

function closeMenu() {
  if (menuCollapse) {
    if (navigation.classList.contains("collapsing") && menuButton.getAttribute("aria-expanded") === "true") {
      navigation.addEventListener("shown.bs.collapse", () => menuCollapse.hide(), { once: true });
    } else if (navigation.classList.contains("show")) menuCollapse.hide();
  } else {
    navigation.classList.remove("show");
    syncMenuState(false);
  }
}

if (menuCollapse) {
  navigation.addEventListener("show.bs.collapse", () => syncMenuState(true));
  navigation.addEventListener("hide.bs.collapse", () => syncMenuState(false));
} else {
  // Si el CDN de JavaScript no está disponible, el contenido y el menú siguen accesibles.
  menuButton.addEventListener("click", () => {
    const open = !navigation.classList.contains("show");
    navigation.classList.toggle("show", open);
    syncMenuState(open);
  });
}
$$("a", navigation).forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("click", event => {
  if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
const desktopQuery = window.matchMedia("(min-width: 992px)");
desktopQuery.addEventListener("change", closeMenu);

if ("IntersectionObserver" in window) {
  const navigationLinks = $$("a[href^='#']", navigation);
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const navigationTarget = entry.target.id === "sobre-mi" ? "servicios" : entry.target.id;
      navigationLinks.forEach(link => {
        if (link.hash === `#${navigationTarget}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-15% 0px -55% 0px", threshold: 0 });
  $$("main > section[id]").forEach(section => sectionObserver.observe(section));
}

// 3. Laboratorio: pestañas con navegación por teclado y cambio de acento.
const previewTabs = $$('[role="tab"][data-preview]');
function selectPreview(tab, moveFocus = false) {
  previewTabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
  });
  if (moveFocus) tab.focus();
}
previewTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectPreview(tab));
  tab.addEventListener("keydown", event => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % previewTabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + previewTabs.length) % previewTabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = previewTabs.length - 1;
    else return;
    event.preventDefault();
    selectPreview(previewTabs[nextIndex], true);
  });
});
$$(".swatch").forEach(swatch => {
  swatch.addEventListener("click", () => {
    $("#live-preview").dataset.accent = swatch.dataset.accent;
    $$(".swatch").forEach(item => item.setAttribute("aria-pressed", String(item === swatch)));
  });
});
const miniButton = $("#mini-demo-button");
miniButton.addEventListener("click", () => {
  const active = miniButton.classList.toggle("is-clicked");
  $("#mini-demo-feedback").textContent = active ? "Así de sencillo puede empezar una conversación. ✨" : "Prueba también otro color o el panel de control.";
});

// 4. Búsqueda y filtros combinados. El contenido también existe sin JavaScript.
const filterButtons = $$("[data-filter]");
const projectItems = $$(".project-item");
const projectSearch = $("#project-search");
let activeProjectFilter = "all";
const normalizeSearch = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
$("#project-total").textContent = String(projectItems.length);

function updateProjects() {
  const query = normalizeSearch(projectSearch.value);
  let visible = 0;
  projectItems.forEach(item => {
    const matchesCategory = activeProjectFilter === "all" || item.dataset.category === activeProjectFilter;
    const matchesSearch = normalizeSearch(item.textContent).includes(query);
    item.hidden = !matchesCategory || !matchesSearch;
    if (!item.hidden) visible += 1;
  });
  filterButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === activeProjectFilter)));
  $("#filter-status").textContent = `${visible} ${visible === 1 ? "proyecto" : "proyectos"}`;
  $("#project-empty").hidden = visible !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeProjectFilter = button.dataset.filter;
    updateProjects();
  });
});
projectSearch.addEventListener("input", updateProjects);
projectSearch.addEventListener("search", updateProjects);
$("#reset-project-filters").addEventListener("click", () => {
  activeProjectFilter = "all";
  projectSearch.value = "";
  updateProjects();
  projectSearch.focus({ preventScroll: true });
});
updateProjects();

// 5. Detalles. Sustituye estos conceptos por tus proyectos reales cuando los tengas.
const PROJECTS = {
  punto: {
    label: "DESARROLLO WEB / DEMOSTRACIÓN",
    title: "Punto Local",
    intro: "Un concepto de sitio para un negocio de servicios. La idea: que una persona entienda qué ofreces y cómo contactarte desde su celular.",
    sections: [
      ["La necesidad", "Un negocio necesita explicar sus servicios sin obligar al visitante a buscar entre demasiada información."],
      ["La propuesta", "Una presentación breve, servicios claros, navegación adaptable y un contacto visible. El recorrido guía hacia una conversación."],
      ["El alcance de esta muestra", "Esta es una demostración de interfaz incluida en el portafolio. No es un trabajo para un cliente ni un sitio comercial publicado."]
    ],
    demo: "punto"
  },
  mesa: {
    label: "SOFTWARE / DEMOSTRACIÓN",
    title: "Mesa Clara",
    intro: "Una propuesta para ver solicitudes de soporte y reconocer qué necesita atención. Puedes probar el cambio de estado con datos ficticios.",
    sections: [
      ["La necesidad", "Cuando las solicitudes llegan por distintos medios, resulta difícil saber qué está pendiente y qué ya se atendió."],
      ["La propuesta", "Un panel con solicitudes, estados y un resumen. Aquí puedes marcar tareas resueltas y ver cómo cambia el conteo."],
      ["El alcance de esta muestra", "La interacción funciona en esta página. Los datos son de ejemplo; no hay usuarios, base de datos ni conexión con un sistema real, y los cambios se reinician al volver a abrir el concepto."]
    ],
    demo: "mesa"
  },
  hp: {
    label: "SOPORTE TÉCNICO / CASO DOCUMENTADO",
    title: "Más allá de la pantalla azul.",
    intro: "Caso publicado por SoftHard México: una laptop HP presentaba pantallazos azules y reinicios constantes.",
    sections: [
      ["El problema", "El equipo tenía problemas al funcionar. El objetivo de la revisión era identificar la causa antes de decidir qué intervención realizar."],
      ["El diagnóstico y el trabajo", "La publicación documenta una falla relacionada con el controlador de la tarjeta gráfica AMD Radeon R7 M340. Se corrigió el problema del controlador, se realizó mantenimiento interno y se revisó el funcionamiento del sistema."],
      ["El resultado reportado", "Según el caso publicado, la laptop volvió a trabajar con normalidad. Este resultado corresponde a ese equipo; cada falla requiere su propia revisión."]
    ],
    source: CONFIG.facebook
  }
};

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function createConceptDemo(type) {
  const demo = createElement("section", "dialog-demo");
  demo.append(createElement("h3", "", type === "mesa" ? "Prueba el flujo" : "Una llamada a la acción, dos enfoques"));
  if (type === "punto") {
    const help = createElement("p", "", "Elige una intención para ver cómo cambia el mensaje de una página.");
    const options = createElement("div", "demo-options");
    const result = createElement("p", "demo-result", "Conoce nuestros servicios y encuentra el que necesitas.");
    result.setAttribute("role", "status");
    const copy = { "Presentar servicios": "Conoce nuestros servicios y encuentra el que necesitas.", "Iniciar contacto": "Cuéntanos qué necesitas y preparemos el siguiente paso." };
    Object.entries(copy).forEach(([label, message], index) => {
      const button = createElement("button", "demo-option", label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(index === 0));
      button.addEventListener("click", () => {
        $$("button", options).forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        result.textContent = message;
      });
      options.append(button);
    });
    demo.append(help, options, result);
  } else {
    demo.append(createElement("p", "", "Solicitudes ficticias. Los cambios solo afectan esta demostración."));
    const tasks = [{ name: "Revisar computadora", done: false }, { name: "Configurar programa", done: false }, { name: "Comprobar conexión", done: true }];
    const count = createElement("p", "demo-result");
    count.setAttribute("role", "status");
    const list = createElement("div", "demo-tasks");
    const updateCount = () => { count.textContent = `${tasks.filter(task => task.done).length} de ${tasks.length} solicitudes resueltas`; };
    tasks.forEach(task => {
      const row = createElement("div", "demo-task");
      const name = createElement("span", "", task.name);
      const button = createElement("button", "demo-task-button");
      button.type = "button";
      function renderTask() {
        row.classList.toggle("is-resolved", task.done);
        button.textContent = task.done ? "Reabrir" : "Marcar resuelta";
        button.setAttribute("aria-label", `${button.textContent}: ${task.name}`);
        updateCount();
      }
      button.addEventListener("click", () => { task.done = !task.done; renderTask(); });
      row.append(name, button);
      list.append(row);
      renderTask();
    });
    demo.append(count, list);
  }
  return demo;
}

const dialog = $("#project-dialog");
let previousDialogTrigger = null;
let restoreProjectFocus = true;
function closeProject(restoreFocus = true) {
  restoreProjectFocus = restoreFocus;
  if (dialog.open) dialog.close();
}
function openProject(projectId, trigger) {
  const project = PROJECTS[projectId];
  if (!project) return;
  previousDialogTrigger = trigger;
  restoreProjectFocus = true;
  $("#dialog-label").textContent = project.label;
  $("#dialog-title").textContent = project.title;
  $("#dialog-intro").textContent = project.intro;
  const content = $("#dialog-content");
  content.replaceChildren();
  project.sections.forEach(([heading, text]) => {
    const section = createElement("section", "dialog-section");
    section.append(createElement("h3", "", heading), createElement("p", "", text));
    content.append(section);
  });
  if (project.demo) content.append(createConceptDemo(project.demo));
  if (project.source) {
    const source = createElement("a", "text-link", "Consultar la página de SoftHard México ↗");
    source.href = project.source;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    content.append(source);
  }
  dialog.showModal();
  document.body.classList.add("dialog-open");
  $("#dialog-close").focus();
}
$$("[data-project]").forEach(button => button.addEventListener("click", () => openProject(button.dataset.project, button)));
$("#dialog-close").addEventListener("click", () => closeProject());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  if (restoreProjectFocus) previousDialogTrigger?.focus({ preventScroll: true });
  else $("#contact-name").focus({ preventScroll: true });
});
$("#dialog-contact").addEventListener("click", event => {
  event.preventDefault();
  const category = previousDialogTrigger?.closest(".project-card")?.dataset.category;
  const service = { web: "Desarrollo web", software: "Software a medida", soporte: "Soporte técnico" }[category];
  if (service) $("#contact-service").value = service;
  hidePreparedMessage();
  closeProject(false);
  try { history.replaceState(null, "", "#contacto"); } catch { /* También funciona al abrir el archivo local. */ }
  $("#contacto").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
});

// 6. Contacto: preparación local y consentimiento explícito antes de abrir WhatsApp.
const whatsappBase = `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, "")}`;
$$("[data-whatsapp-link]").forEach(link => { link.href = whatsappBase; });
const contactForm = $("#contact-form");
function hidePreparedMessage() {
  $("#message-preview").hidden = true;
  $("#message-content").textContent = "";
  $("#whatsapp-send").href = whatsappBase;
  $("#form-status").textContent = "";
}
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const service = String(data.get("service") || "").trim();
  const city = String(data.get("city") || "").trim();
  const description = String(data.get("message") || "").trim();
  if (name.length < 2 || description.length < 10) {
    $("#form-status").textContent = "Escribe tu nombre y una descripción de al menos 10 caracteres.";
    const field = name.length < 2 ? $("#contact-name") : $("#contact-message");
    field.setCustomValidity(name.length < 2 ? "Escribe un nombre de al menos 2 caracteres." : "Describe tu necesidad con al menos 10 caracteres.");
    field.reportValidity();
    field.focus();
    return;
  }
  const message = `Hola, ${CONFIG.name}. Soy ${name}.\n\nNecesito: ${service}.\nCiudad: ${city}.\n\n${description}\n\nTe contacto desde tu portafolio.`;
  $("#message-content").textContent = message;
  $("#whatsapp-send").href = `${whatsappBase}?text=${encodeURIComponent(message)}`;
  $("#message-preview").hidden = false;
  $("#form-status").textContent = "Tu mensaje está preparado. Revísalo y usa Continuar en WhatsApp si deseas abrir la conversación.";
  $("#whatsapp-send").focus({ preventScroll: true });
  $("#message-preview").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "nearest" });
});
$$("input, textarea", contactForm).forEach(field => field.addEventListener("input", () => field.setCustomValidity("")));
// Evita continuar con una versión anterior del mensaje después de editarlo.
contactForm.addEventListener("input", hidePreparedMessage);

// 7. Un servicio lleva al formulario con la opción elegida, sin enviar nada.
$$("[data-contact-service]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    $("#contact-service").value = link.dataset.contactService;
    hidePreparedMessage();
    try { history.replaceState(null, "", "#contacto"); } catch { /* El enlace sigue siendo útil en archivos locales. */ }
    $("#contacto").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    $("#contact-name").focus({ preventScroll: true });
  });
});
$("#current-year").textContent = String(new Date().getFullYear());

// El envío nativo queda bloqueado si JavaScript está desactivado o falla al cargar.
// El enlace directo de WhatsApp sigue disponible en ambos casos.
$(".form-submit").disabled = false;
$("#contact-fields").disabled = false;

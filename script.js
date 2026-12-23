/**
 * isn Turismo — Interações e links diretos para WhatsApp
 * Altere apenas o número abaixo (DDI + DDD + número, somente dígitos)
 * para direcionar todos os botões do site ao seu WhatsApp oficial.
 */
const WHATSAPP_NUMBER = "5500999999999";

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// 1. Sync all [data-wa-message] links with the single WHATSAPP_NUMBER constant
document.querySelectorAll("[data-wa-message]").forEach((el) => {
  const msg = el.getAttribute("data-wa-message");
  if (msg) {
    el.setAttribute("href", buildWhatsAppUrl(msg));
  }
});

// 2. Floating Header scroll state
const siteHeader = document.getElementById("siteHeader");
const handleScroll = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
};
window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// 3. Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 4. Theme Toggle (dark default + optional light mode)
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("isn-turismo-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("isn-turismo-theme", next);
  });
}

// 5. Quick Quote Bar -> Opens WhatsApp with pre-filled details
const travelDateInput = document.getElementById("travelDate");
if (travelDateInput) {
  const now = new Date();
  const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
  travelDateInput.setAttribute("min", localToday);
}

const quoteForm = document.getElementById("quoteForm");
if (quoteForm) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const tripType = document.getElementById("tripType").value;
    const origin = document.getElementById("origin").value.trim() || "não informada";
    const destination = document.getElementById("destination").value.trim() || "a definir";
    const rawDate = document.getElementById("travelDate").value;
    const passengers = document.getElementById("passengers").value;

    let formattedDate = "flexível";
    if (rawDate) {
      const [year, month, day] = rawDate.split("-");
      formattedDate = `${day}/${month}/${year}`;
    }

    const message = [
      `Olá! Vim pelo site da *isn Turismo* e gostaria de comprar uma passagem:`,
      `• Modalidade: ${tripType}`,
      `• Saindo de: ${origin}`,
      `• Indo para: ${destination}`,
      `• Data de ida: ${formattedDate}`,
      `• Quantidade: ${passengers}`,
      ``,
      `Pode me enviar as melhores opções disponíveis?`
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  });
}

// 6. Destination Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const destGrid = document.getElementById("destGrid");
const destCards = document.querySelectorAll(".dest-card");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    if (destGrid) {
      destGrid.classList.toggle("is-filtered", filter !== "todos");
    }

    destCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      const show = filter === "todos" || category === filter;
      card.classList.toggle("is-hidden", !show);
      if (show) {
        card.classList.add("is-visible");
      }
    });
  });
});

// 7. FAQ Accordion
document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-question");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const isOpen = item.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});

// 8. Scroll Reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// 9. Info Modal for Institutional / Placeholder Links
const infoModal = document.getElementById("infoModal");
const infoModalTitle = document.getElementById("infoModalTitle");
const infoModalBody = document.getElementById("infoModalBody");

const modalContent = {
  privacidade: {
    title: "Política de Privacidade",
    body: "A isn Turismo utiliza os dados informados exclusivamente para cotações e emissão de passagens solicitadas pelo cliente via WhatsApp, sem compartilhamento indevido com terceiros."
  },
  termos: {
    title: "Termos de Emissão",
    body: "Os valores exibidos no site são referências ilustrativas e estão sujeitos à disponibilidade e às regras tarifárias da companhia aérea ou viação no momento da emissão."
  },
  remarcacao: {
    title: "Trocas e Remarcações",
    body: "Alterações de data, horário ou cancelamentos seguem as políticas da tarifa adquirida. Basta chamar nosso atendimento no WhatsApp com o seu localizador."
  },
  mapa: {
    title: "Endereço e Atendimento",
    body: "Substitua este endereço pelo link oficial do Google Maps da isn Turismo no arquivo index.html. Enquanto isso, nosso atendimento online atende todo o Brasil pelo WhatsApp."
  },
  instagram: {
    title: "Instagram da isn Turismo",
    body: "Insira aqui o link oficial do perfil @isnturismo para conectar suas redes sociais diretamente no rodapé."
  }
};

document.querySelectorAll("[data-info-modal]").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    const key = trigger.getAttribute("data-info-modal");
    const entry = modalContent[key];
    if (!entry || !infoModal) return;
    infoModalTitle.textContent = entry.title;
    infoModalBody.textContent = entry.body;
    infoModal.hidden = false;
  });
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", () => {
    if (infoModal) infoModal.hidden = true;
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && infoModal && !infoModal.hidden) {
    infoModal.hidden = true;
  }
});

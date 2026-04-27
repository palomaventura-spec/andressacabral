// SCROLL SUAVE PARA LINKS INTERNOS

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// ANIMAÇÃO AO APARECER NA TELA (SCROLL REVEAL)

const elements = document.querySelectorAll(
  ".section, .benefits, .about, .cta, .card, .about-text"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

elements.forEach((el) => {
  el.classList.add("hidden");
  observer.observe(el);
});


// EFEITO NO HEADER AO ROLAR

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(15, 14, 14, 0.6)";
    navbar.style.backdropFilter = "blur(10px)";
    navbar.style.padding = "10px 20px";
    navbar.style.borderRadius = "999px";
  } else {
    navbar.style.background = "transparent";
    navbar.style.backdropFilter = "none";
    navbar.style.padding = "0";
  }
});


// BOTÃO WHATSAPP - ABRIR COM MENSAGEM DINÂMICA

const ctaButton = document.querySelector(".cta .primary-button");

if (ctaButton) {
  ctaButton.addEventListener("click", () => {
    console.log("Usuário clicou para agendar via WhatsApp");
  });
}
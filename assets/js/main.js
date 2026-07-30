const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const slides = [...document.querySelectorAll(".hero-slide")];
let slideIndex = 0;

if (slides.length > 1) {
  setInterval(() => {
    slides[slideIndex].classList.remove("active");
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add("active");
  }, 5200);
}

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector(".carousel-track");
  const previous = carousel.querySelector("[data-prev]");
  const next = carousel.querySelector("[data-next]");

  if (!track || !previous || !next) return;

  const scrollByCard = (direction) => {
    const card = track.firstElementChild;
    const amount = card ? card.getBoundingClientRect().width + 22 : 360;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  previous.addEventListener("click", () => scrollByCard(-1));
  next.addEventListener("click", () => scrollByCard(1));
});

document.querySelectorAll(".filter-bar").forEach((bar) => {
  const targetSelector = bar.dataset.target;
  const items = [...document.querySelectorAll(targetSelector)];
  const buttons = [...bar.querySelectorAll("[data-filter]")];

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      items.forEach((item) => {
        const shouldShow = filter === "all" || item.dataset.category === filter;
        item.style.display = shouldShow ? "" : "none";
      });
    });
  });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    const image = item.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("active");
  });
});

lightbox?.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll("[data-reveal]").forEach((item) => revealObserver.observe(item));

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.addEventListener("click", () => {
    console.info("WhatsApp CTA clicked:", link.href);
  });
});

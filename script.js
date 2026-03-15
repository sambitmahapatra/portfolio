const revealItems = document.querySelectorAll(".reveal");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const lightboxTriggers = document.querySelectorAll(".project-shot-trigger");
const lightboxCloseControls = document.querySelectorAll("[data-lightbox-close]");
let lastFocusedTrigger = null;

if (!("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -30px 0px",
  }
);

if ("IntersectionObserver" in window) {
  revealItems.forEach((item) => observer.observe(item));
}

const closeLightbox = () => {
  if (!lightbox || lightbox.hasAttribute("hidden")) {
    return;
  }

  lightbox.setAttribute("hidden", "");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");

  if (lastFocusedTrigger) {
    lastFocusedTrigger.focus();
  }
};

const openLightbox = (trigger) => {
  if (!lightbox || !lightboxImage || !lightboxCaption) {
    return;
  }

  const image = trigger.querySelector("img");
  const caption = trigger.closest(".project-shot")?.querySelector("figcaption");

  if (!image) {
    return;
  }

  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = caption?.textContent?.trim() || image.alt;
  lightbox.removeAttribute("hidden");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  lastFocusedTrigger = trigger;

  const closeButton = lightbox.querySelector(".lightbox-close");
  closeButton?.focus();
};

lightboxTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => openLightbox(trigger));
});

lightboxCloseControls.forEach((control) => {
  control.addEventListener("click", closeLightbox);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

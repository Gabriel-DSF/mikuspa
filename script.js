// Page unique : les boutons du menu font défiler jusqu'à la section
// (le défilement doux vient de "scroll-behavior: smooth" dans style.css)
const buttons = document.querySelectorAll("[data-target]");

function goTo(id) {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "auto" });
  } else {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "auto", block: "start" });
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-target]");
  if (button) goTo(button.dataset.target);
});

// Surligne le bouton de la section visible pendant le défilement
function setCurrent(id) {
  buttons.forEach((button) => {
    if (button.dataset.target === id) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  buttons.forEach((button) => {
    const section = document.getElementById(button.dataset.target);
    if (section) observer.observe(section);
  });
}

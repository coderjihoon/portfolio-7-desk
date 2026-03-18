const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const navLinks = nav ? nav.querySelectorAll("a") : [];
const forms = document.querySelectorAll("[data-demo-form]");

const closeNav = () => {
  if (!header || !navToggle) return;
  header.classList.remove("is-nav-open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
};

if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1080) {
      closeNav();
    }
  });
}

forms.forEach((form) => {
  const type = form.getAttribute("data-demo-form");
  const feedback = document.querySelector(`[data-form-feedback="${type}"]`);

  if (!(form instanceof HTMLFormElement) || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const email = String(data.get("email") || "").trim();

    feedback.textContent =
      type === "hero"
        ? `${email} is ready to join the list. Connect this form to your real signup flow when you are ready.`
        : `${email} has been added to the demo newsletter flow. Connect your email provider to make it live.`;

    form.reset();
  });
});

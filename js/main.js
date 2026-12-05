(() => {
  // Where quote requests go. Set this to the business inbox before launch.
  const QUOTE_EMAIL = "info@example.com";

  // Sticky nav border
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = document.querySelector(".nav__toggle");
  const links = document.getElementById("nav-links");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Quote form: validates, then opens a pre-filled email to the business.
  const form = document.getElementById("quote-form");
  const status = form.querySelector(".form__status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name;
    const email = form.elements.email;
    let ok = true;
    [name, email].forEach((f) => f.removeAttribute("aria-invalid"));
    if (!name.value.trim()) { name.setAttribute("aria-invalid", "true"); ok = false; }
    if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) { email.setAttribute("aria-invalid", "true"); ok = false; }
    if (!ok) {
      status.textContent = "Please add your name and a valid email.";
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    const services = [...form.querySelectorAll('input[name="services"]:checked')].map((i) => i.value);
    const body = [
      `Name: ${name.value.trim()}`,
      `Phone: ${form.elements.phone.value.trim() || "-"}`,
      `Email: ${email.value.trim()}`,
      `Site location: ${form.elements.location.value.trim() || "-"}`,
      `Services: ${services.join(", ") || "-"}`,
      "",
      form.elements.details.value.trim(),
    ].join("\n");
    const subject = `Quote request from ${name.value.trim()}`;
    window.location.href = `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Opening your email app to send the request.";
  });
})();

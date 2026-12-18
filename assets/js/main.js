(() => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuToggle && navigation) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const form = document.querySelector("#assessment-request");
  if (!form) return;

  const utility = form.querySelector("#utility");
  const otherUtilityField = form.querySelector("#utility-other-field");
  const otherUtility = form.querySelector("#utility-other");
  const contactMethod = form.querySelector("#contact-method");
  const phone = form.querySelector("#phone");

  utility.addEventListener("change", () => {
    const isOther = utility.value === "Other utility provider";
    otherUtilityField.hidden = !isOther;
    otherUtility.disabled = !isOther;
    otherUtility.required = isOther;
  });

  contactMethod.addEventListener("change", () => {
    const needsPhone = contactMethod.value === "Phone call" || contactMethod.value === "Text message";
    phone.required = needsPhone;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const fields = new FormData(form);
    const details = Array.from(fields.entries())
      .filter(([name]) => name !== "Consent to be contacted")
      .map(([name, value]) => `${name}: ${value}`);
    details.push("Consent to be contacted about this assessment request: Yes");

    const subject = "Complimentary home energy assessment request";
    const body = [
      "Hello Aquabryn Consulting,",
      "",
      "I would like to request a complimentary home energy assessment. My details are below.",
      "",
      ...details,
      "",
      "I understand this request is subject to service availability and eligibility.",
    ].join("\n");

    window.location.href = `mailto:Aquabrynsystems@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();

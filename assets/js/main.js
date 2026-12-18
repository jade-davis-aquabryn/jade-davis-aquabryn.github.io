(() => {
  const campaignParameters = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "ref",
    "referral_id",
  ];
  const attribution = {};
  const query = new URLSearchParams(window.location.search);

  campaignParameters.forEach((name) => {
    const value = query.get(name);
    if (value && /^[A-Za-z0-9][A-Za-z0-9_-]{0,39}$/.test(value)) {
      attribution[name] = value;
    }
  });

  if (window.location.search) {
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.hash}`,
    );
  }

  if (Object.keys(attribution).length) {
    document.querySelectorAll('a[href="/contact/"]').forEach((link) => {
      const contactUrl = new URL(link.href);
      contactUrl.search = "";
      Object.entries(attribution).forEach(([name, value]) => {
        contactUrl.searchParams.set(name, value);
      });
      link.href = contactUrl.toString();
    });
  }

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
  const email = form.querySelector("#email");
  const phone = form.querySelector("#phone");
  const requestFields = form.querySelector("#request-fields");
  const submitButton = form.querySelector(".form-submit");
  const preparedMessage = form.querySelector("#prepared-message");
  const preparedRequest = form.querySelector("#prepared-request");

  utility.addEventListener("change", () => {
    const isOther = utility.value === "Other utility provider";
    otherUtilityField.hidden = !isOther;
    otherUtility.disabled = !isOther;
  });

  contactMethod.addEventListener("change", () => {
    const needsEmail = contactMethod.value === "Email";
    const needsPhone = contactMethod.value === "Phone call" || contactMethod.value === "Text message";
    email.disabled = !needsEmail;
    email.required = needsEmail;
    phone.disabled = !needsPhone;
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

    const campaignDetails = Object.entries(attribution)
      .map(([name, value]) => `${name}: ${value}`);
    const request = [
      "Hello Aquabryn Consulting,",
      "",
      "I would like to request a complimentary home energy assessment. My details are below.",
      "",
      ...details,
      ...(campaignDetails.length ? ["", "Campaign/referral identifiers:", ...campaignDetails] : []),
      "",
      "I understand this request is subject to service availability and eligibility.",
    ].join("\n");

    preparedRequest.value = request;
    preparedMessage.hidden = false;
    preparedMessage.focus();

    // Keep personal information out of the mailto URI. The visitor copies the
    // prepared message into the blank, addressed draft themselves.
    window.location.href = "mailto:Aquabrynsystems@gmail.com";
  });

  contactMethod.value = "";
  requestFields.disabled = false;
  submitButton.disabled = false;
})();

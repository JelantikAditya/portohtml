/* ============================================================
   contact.js — client-side validation + form submission
   Uses Web3Forms (https://web3forms.com) — free, no backend.
   SETUP: replace WEB3FORMS_KEY below with your own access key.
   ============================================================ */
(() => {
  "use strict";

  // 🔑 Get a free access key at https://web3forms.com (takes 1 minute)
  const WEB3FORMS_KEY = "a3993d3d-fb58-4621-a1cc-c78ead09dc04";

  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");
  const btnLabel = submitBtn.querySelector(".btn-label");
  const spinner = submitBtn.querySelector(".spinner");

  const fields = {
    name: form.querySelector("#name"),
    email: form.querySelector("#email"),
    message: form.querySelector("#message"),
  };

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(name, msg) {
    const input = fields[name];
    const wrapper = input.closest(".field");
    const errEl = form.querySelector(`[data-error-for="${name}"]`);
    wrapper.classList.toggle("has-error", Boolean(msg));
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (errEl) errEl.textContent = msg || "";
  }

  function validateField(name) {
    const val = fields[name].value.trim();
    if (name === "name") {
      if (!val) return "Please enter your name.";
      if (val.length < 2) return "Name is too short.";
    }
    if (name === "email") {
      if (!val) return "Please enter your email.";
      if (!emailRe.test(val)) return "Enter a valid email address.";
    }
    if (name === "message") {
      if (!val) return "Please enter a message.";
      if (val.length < 10) return "Message should be at least 10 characters.";
    }
    return "";
  }

  function validateAll() {
    let valid = true;
    Object.keys(fields).forEach((name) => {
      const err = validateField(name);
      setError(name, err);
      if (err) valid = false;
    });
    return valid;
  }

  // live validation after first blur
  Object.keys(fields).forEach((name) => {
    fields[name].addEventListener("blur", () => setError(name, validateField(name)));
    fields[name].addEventListener("input", () => {
      if (fields[name].closest(".field").classList.contains("has-error")) {
        setError(name, validateField(name));
      }
    });
  });

  function setLoading(loading) {
    submitBtn.disabled = loading;
    spinner.classList.toggle("hidden", !loading);
    btnLabel.textContent = loading ? "Sending..." : "Send Message";
  }

  function showStatus(msg, type) {
    statusEl.textContent = msg;
    statusEl.style.color =
      type === "success" ? "#22D3EE" : type === "error" ? "#F472B6" : "#94A3B8";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    showStatus("", "");

    // honeypot
    if (form.botcheck && form.botcheck.value) return;

    if (!validateAll()) {
      showStatus("Please fix the highlighted fields.", "error");
      return;
    }

    // If no key configured, fall back to a mailto so the form is still usable.
    if (!WEB3FORMS_KEY || WEB3FORMS_KEY === "YOUR_ACCESS_KEY_HERE") {
      const subject = encodeURIComponent(`Portfolio message from ${fields.name.value}`);
      const body = encodeURIComponent(`${fields.message.value}\n\n— ${fields.name.value} (${fields.email.value})`);
      window.location.href = `mailto:adityabaskara698@gmail.com?subject=${subject}&body=${body}`;
      showStatus("Opening your email app… (Tip: add a Web3Forms key to send directly.)", "success");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        access_key: WEB3FORMS_KEY,
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        message: fields.message.value.trim(),
        subject: `New portfolio message from ${fields.name.value.trim()}`,
        from_name: "Portfolio Website",
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        form.reset();
        Object.keys(fields).forEach((name) => setError(name, ""));
        showStatus("✓ Thanks! Your message has been sent. I'll reply soon.", "success");
      } else {
        showStatus("Something went wrong. Please try again or email me directly.", "error");
      }
    } catch (err) {
      showStatus("Network error. Please check your connection and try again.", "error");
    } finally {
      setLoading(false);
    }
  });
})();

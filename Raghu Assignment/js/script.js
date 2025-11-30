// main.js — UI behaviors: accordion, FAQ, marquee duplication, captcha, forms

document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------
     Marquee: duplicate track for smooth infinite scroll
     --------------------------- */
  const marqueeTrack = document.querySelector(".marquee-track");
  if (marqueeTrack) {
    // clone inner content to allow seamless scroll
    const inner = marqueeTrack.querySelector(".stats-container");
    if (inner) {
      const clone = inner.cloneNode(true);
      marqueeTrack.appendChild(clone);
    }
  }

  /* ---------------------------
     Accordions (Why Choose) — toggle
     --------------------------- */
  document.querySelectorAll(".accordion-item").forEach(item => {
    const btn = item.querySelector(".accordion-trigger");
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      // close all siblings
      document.querySelectorAll(".accordion-item").forEach(sib => {
        sib.classList.remove("open");
        const b = sib.querySelector(".accordion-trigger");
        if (b) b.setAttribute("aria-expanded", "false");
      });

      if (!expanded) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      } else {
        item.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* ---------------------------
     FAQ toggle
     --------------------------- */
  document.querySelectorAll(".faq-item").forEach(f => {
    const btn = f.querySelector(".faq-trigger");
    btn.addEventListener("click", () => {
      f.classList.toggle("open");
      const chevron = btn.querySelector(".faq-chevron");
      if (f.classList.contains("open")) chevron.textContent = "–";
      else chevron.textContent = "+";
    });
  });

  /* ---------------------------
     Captcha: simple 4-digit generator
     --------------------------- */
  function genCaptcha() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }
  // map of captcha boxes
  const captchaMap = [
    { boxId: "captchaBox", btnId: "refreshCaptcha" , inputId:"captcha1"},
    { boxId: "captchaBox2", btnId: "refreshCaptcha2" , inputId:"captcha2"},
    { boxId: "captchaBox3", btnId: "refreshCaptcha3" , inputId:"captcha3"}
  ];

  captchaMap.forEach(cfg => {
    const box = document.getElementById(cfg.boxId);
    const btn = document.getElementById(cfg.btnId);
    if (box) box.textContent = genCaptcha();
    if (btn && box) {
      btn.addEventListener("click", () => { box.textContent = genCaptcha(); });
    }
  });

  /* ---------------------------
     Simple form validations & fake submit
     --------------------------- */
  function attachForm(formId, captchaBoxId, feedbackId) {
    const form = document.getElementById(formId);
    const captchaBox = document.getElementById(captchaBoxId);
    const feedback = document.getElementById(feedbackId);
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      feedback.textContent = "";
      const name = form.querySelector('input[name="name"]')?.value?.trim();
      const phone = form.querySelector('input[name="phone"]')?.value?.trim();
      const captchaInput = form.querySelector('input[name="captcha"]')?.value?.trim();
      const terms = form.querySelector('input[type="checkbox"]')?.checked;

      // basic checks
      if (!name) { feedback.textContent = "Please enter your name."; return; }
      if (!phone || !/^\d{10}$/.test(phone)) { feedback.textContent = "Please enter a valid 10-digit mobile number."; return; }
      if (!captchaInput || (captchaBox && captchaInput !== captchaBox.textContent)) { feedback.textContent = "Incorrect captcha. Please check."; return; }
      if (!terms) { feedback.textContent = "Please accept terms and privacy policy."; return; }

      // fake submit (since no backend). Show success and reset captcha
      feedback.style.color = "green";
      feedback.textContent = "Thank you! Your request has been received. We'll contact you shortly.";
      setTimeout(() => {
        // reset form & captcha color after a short time
        form.reset();
        if (captchaBox) captchaBox.textContent = genCaptcha();
        feedback.style.color = "";
      }, 1600);
    });
  }

  attachForm("consultForm", "captchaBox", "consultFeedback");
  attachForm("apptForm", "captchaBox2", "apptFeedback");
  attachForm("expertForm", "captchaBox3", "expertFeedback");

  /* ---------------------------
     CTA & bottom nav interactions
     --------------------------- */
  const bookNow = document.getElementById("bookNow");
  const bookNav = document.getElementById("bookNav");
  if (bookNow && bookNav) {
    [bookNow, bookNav].forEach(el => {
      el.addEventListener("click", () => {
        // smooth scroll to appointment form
        const appt = document.querySelector(".appointment-form");
        if (appt) appt.scrollIntoView({ behavior: "smooth", block: "start" });
        // highlight the form briefly
        appt.classList.add("flash");
        setTimeout(()=> appt.classList.remove("flash"), 1400);
      });
    });
  }

  // callback nav scroll to consult form
  const callbackNav = document.getElementById("callbackNav");
  if (callbackNav) {
    callbackNav.addEventListener("click", () => {
      const consult = document.getElementById("consultFormSection");
      if (consult) consult.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------------------------
     Minimal accessibility: keyboard for accordion and faq
     --------------------------- */
  document.querySelectorAll(".accordion-trigger, .faq-trigger").forEach(btn => {
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    });
  });
});

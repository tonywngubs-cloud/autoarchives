(() => {
  if (window.gsap && window.CustomEase) {
    window.gsap.registerPlugin(window.CustomEase);
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const deepEase = window.CustomEase
    ? window.CustomEase.create("autoArchivesDeep", "M0,0 C0.22,1 0.36,1 1,1")
    : "expo.out";
  const form = document.getElementById("check");
  const siteHeader = document.getElementById("mainNav");
  const input = document.getElementById("vinInput");
  const controls = document.getElementById("lookupControls");
  const pills = document.getElementById("heroPills");
  const paymentNote = document.getElementById("lookupNote");
  const statusPanel = document.getElementById("lookupStatus");
  const readyPanel = document.getElementById("lookupReady");
  const progressBar = document.getElementById("progressBar");
  const scanText = document.getElementById("scanText");
  const reportFoundText = document.getElementById("reportFoundText");
  const checkButton = document.getElementById("checkBtn");
  const payButton = document.getElementById("payBtn");
  const resetButton = document.getElementById("resetBtn");
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");
  const motionAvailable = Boolean(window.gsap && window.ScrollTrigger);
  let morphing = false;
  let toastTimer;
  let toastTween;

  document.getElementById("copyrightYear").textContent = new Date().getFullYear();

  const mobileMenu = document.getElementById("mobileMenu");
  const menuButton = document.getElementById("mobileMenuBtn");
  let scrollFrame = 0;

  function updateNavState() {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 56);
    scrollFrame = 0;
  }

  function requestNavUpdate() {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateNavState);
  }

  window.addEventListener("scroll", requestNavUpdate, { passive: true });
  updateNavState();

  function setMenuOpen(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open more navigation");
    if (open) {
      mobileMenu.hidden = false;
      if (motionAvailable && !reducedMotion) {
        window.gsap.fromTo(mobileMenu, { autoAlpha: 0, y: 8, scale: .98 }, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: .55,
          ease: deepEase,
          clearProps: "opacity,visibility,transform"
        });
      }
    } else if (motionAvailable && !reducedMotion && !mobileMenu.hidden) {
      window.gsap.to(mobileMenu, {
        autoAlpha: 0,
        y: 6,
        duration: .3,
        ease: "power2.in",
        onComplete: () => {
          mobileMenu.hidden = true;
          mobileMenu.removeAttribute("style");
        }
      });
    } else {
      mobileMenu.hidden = true;
    }
  }

  menuButton.addEventListener("click", () => setMenuOpen(mobileMenu.hidden));

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.hidden) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!mobileMenu.hidden && !mobileMenu.contains(event.target) && !menuButton.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  function showToast(message) {
    window.clearTimeout(toastTimer);
    if (toastTween) toastTween.kill();
    toastMessage.textContent = message;
    toast.hidden = false;

    if (motionAvailable && !reducedMotion) {
      window.gsap.fromTo(toast, { autoAlpha: 0, y: 12 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: deepEase
      });
    }

    toastTimer = window.setTimeout(() => {
      if (motionAvailable && !reducedMotion) {
        toastTween = window.gsap.to(toast, {
          autoAlpha: 0,
          y: 8,
          duration: 0.45,
          ease: deepEase,
          onComplete: () => { toast.hidden = true; }
        });
      } else {
        toast.hidden = true;
      }
    }, 4200);
  }

  function isValidVehicleId(value) {
    const normalized = value.replace(/\s+/g, "").toUpperCase();
    const vin = /^[A-HJ-NPR-Z0-9]{17}$/;
    const plate = /^[A-Z]{2,3}[\s-]?\d{3,4}[\s-]?[A-Z]{0,2}$/i;
    return vin.test(normalized) || plate.test(value.trim());
  }

  function updateLookupAction() {
    const shouldShow = !morphing && isValidVehicleId(input.value.trim());
    if (shouldShow === !checkButton.hidden) return;

    checkButton.hidden = !shouldShow;
    if (shouldShow && motionAvailable && !reducedMotion) {
      window.gsap.fromTo(checkButton, { autoAlpha: 0, y: 8 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        ease: deepEase,
        clearProps: "opacity,visibility,transform"
      });
    }
  }

  input.addEventListener("input", updateLookupAction);

  function animateToReport(vehicleId) {
    if (morphing) return;
    morphing = true;
    checkButton.disabled = true;
    input.disabled = true;
    statusPanel.hidden = false;
    scanText.textContent = "Checking records...";
    progressBar.style.width = "0%";

    if (motionAvailable && !reducedMotion) {
      const collapseItems = [controls, pills, paymentNote].filter(Boolean);
      const timeline = window.gsap.timeline({
        defaults: { ease: deepEase },
        onComplete: () => {
          collapseItems.forEach((element) => { element.hidden = true; });
          statusPanel.style.opacity = "1";
          statusPanel.style.transform = "none";
          runScan(vehicleId);
        }
      });

      collapseItems.forEach((element) => {
        element.style.overflow = "hidden";
      });

      timeline.to(collapseItems, {
        height: 0,
        marginTop: 0,
        marginBottom: 0,
        paddingTop: 0,
        paddingBottom: 0,
        borderTopWidth: 0,
        borderBottomWidth: 0,
        opacity: 0,
        duration: 0.72,
        stagger: 0.045
      });
      timeline.fromTo(statusPanel, { autoAlpha: 0, y: 8 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.55
      }, "-=0.16");
    } else {
      controls.hidden = true;
      pills.hidden = true;
      paymentNote.hidden = true;
      runScan(vehicleId);
    }

    function runScan(id) {
      if (motionAvailable && !reducedMotion) {
        window.gsap.to(progressBar, {
          width: "100%",
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: function () {
            scanText.textContent = this.progress() < 0.72
              ? "Checking records..."
              : "Preparing your preview...";
          },
          onComplete: () => showReport(id)
        });
      } else {
        progressBar.style.width = "100%";
        scanText.textContent = "Preparing your preview...";
        window.setTimeout(() => showReport(id), 1600);
      }
    }
  }

  function showReport(vehicleId) {
    const normalized = vehicleId.trim().toUpperCase();
    const lead = document.createTextNode("Demo report for ");
    const id = document.createElement("strong");
    id.textContent = normalized;
    const tail = document.createTextNode(" · Ready to unlock");
    reportFoundText.replaceChildren(lead, id, tail);
    statusPanel.hidden = true;
    readyPanel.hidden = false;
    morphing = false;

    if (motionAvailable && !reducedMotion) {
      window.gsap.fromTo(readyPanel, { autoAlpha: 0, y: 12, scale: .985 }, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: deepEase
      });
      payButton.classList.add("is-pulsing");
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (morphing || controls.hidden) return;

    const value = input.value.trim();
    if (!value || !isValidVehicleId(value)) {
      controls.classList.remove("shake");
      void controls.offsetWidth;
      controls.classList.add("shake");
      showToast("Invalid VIN — please enter a valid 17-character VIN or number plate.");
      input.focus();
      return;
    }

    animateToReport(value);
  });

  payButton.addEventListener("click", () => {
    showToast("Payment is not connected in this preview. No charge was made.");
  });

  resetButton.addEventListener("click", () => {
    if (motionAvailable && !reducedMotion) {
      window.gsap.killTweensOf([controls, pills, paymentNote, statusPanel, progressBar, readyPanel]);
    }
    morphing = false;
    readyPanel.hidden = true;
    statusPanel.hidden = true;
    controls.hidden = false;
    pills.hidden = false;
    paymentNote.hidden = false;
    input.disabled = false;
    checkButton.disabled = false;
    input.value = "";
    checkButton.hidden = true;
    progressBar.style.width = "0%";
    scanText.textContent = "Checking records...";
    payButton.classList.remove("is-pulsing");

    [controls, pills, paymentNote].forEach((element) => {
      element.removeAttribute("style");
    });
    if (motionAvailable && !reducedMotion) {
      window.gsap.fromTo([controls, pills, paymentNote], { autoAlpha: 0, y: 8 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: deepEase,
        onComplete: () => {
          [controls, pills, paymentNote].forEach((element) => element.removeAttribute("style"));
        }
      });
    }
    input.focus();
  });

  if (!motionAvailable || reducedMotion) return;

  window.gsap.registerPlugin(window.ScrollTrigger);
  window.gsap.config({ force3D: true });
  window.gsap.defaults({ ease: deepEase });
  document.documentElement.classList.add("motion-ready");

  window.gsap.to(".hero-image", {
    scale: 1,
    duration: 1.8,
    ease: deepEase
  });
  window.gsap.fromTo(".hero-enter", { autoAlpha: 0, y: 24 }, {
    autoAlpha: 1,
    y: 0,
    duration: 1.15,
    stagger: 0.14,
    delay: 0.12,
    ease: deepEase,
    clearProps: "transform"
  });
  window.gsap.to(".hero-image", {
    yPercent: 11,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1.15,
      invalidateOnRefresh: true
    }
  });

  document.querySelectorAll(".reveal").forEach((element) => {
    window.gsap.fromTo(element, { autoAlpha: 0, y: 20 }, {
      autoAlpha: 1,
      y: 0,
      duration: 1.15,
      ease: deepEase,
      clearProps: "transform",
      scrollTrigger: {
        trigger: element,
        start: "top 86%",
        once: true
      }
    });
  });

  document.querySelectorAll(".reveal-grid").forEach((grid) => {
    const cards = Array.from(grid.children);
    if (!cards.length) return;
    window.gsap.fromTo(cards, { autoAlpha: 0, y: 18 }, {
      autoAlpha: 1,
      y: 0,
      duration: 1.1,
      stagger: 0.14,
      ease: deepEase,
      clearProps: "transform",
      scrollTrigger: {
        trigger: grid,
        start: "top 85%",
        once: true
      }
    });
  });

  document.querySelectorAll("[data-count]").forEach((element) => {
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix || "";
    const counter = { value: 0 };
    window.gsap.to(counter, {
      value: target,
      duration: 2,
      ease: deepEase,
      snap: { value: 1 },
      onUpdate: () => {
        element.textContent = `${Math.round(counter.value).toLocaleString("en-US")}${suffix}`;
      },
      onComplete: () => {
        element.textContent = `${target.toLocaleString("en-US")}${suffix}`;
      },
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true
      }
    });
  });

})();

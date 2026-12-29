/* ==========================================================================
   Parents' Association English School & Jr. College of Science, Satara
   Interactive UI Controller (Zero External Dependencies)
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     2. Hero Mount & Sticky Header Elevation + Scroll Spy
     ------------------------------------------------------------------------ */
  const heroEl = document.getElementById("top");
  const headerEl = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (heroEl && !prefersReducedMotion) {
    window.requestAnimationFrame(() => heroEl.classList.add("is-ready"));
  }

  function onScroll() {
    const y = window.scrollY;
    if (headerEl) {
      headerEl.classList.toggle("is-scrolled", y > 24);
    }
    const marker = y + 160;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= marker) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     3. Reveal on Scroll & Subtle Stat Count-Up
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    if (!Number.isFinite(target) || prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    }
    window.requestAnimationFrame(tick);
  }

  document.querySelectorAll("[data-count]").forEach(animateCounter);

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById("mobile-drawer");
  const openBtn = document.getElementById("mobile-menu-open");
  const closeBtn = document.getElementById("mobile-menu-close");

  function setDrawer(open) {
    if (!drawer || !openBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    openBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  openBtn?.addEventListener("click", () => setDrawer(true));
  closeBtn?.addEventListener("click", () => setDrawer(false));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer) setDrawer(false);
  });
  drawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setDrawer(false));
  });

  /* ------------------------------------------------------------------------
     5. Academic Pathways Explorer Tabs
     ------------------------------------------------------------------------ */
  const pathwayTabs = Array.from(document.querySelectorAll(".pathway-tab"));
  const pathwayPanels = Array.from(document.querySelectorAll(".pathway-panel"));

  function activatePathway(tab) {
    const targetId = tab.getAttribute("aria-controls");
    pathwayTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    pathwayPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === targetId);
    });
  }

  pathwayTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activatePathway(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx =
          e.key === "ArrowRight"
            ? (idx + 1) % pathwayTabs.length
            : (idx - 1 + pathwayTabs.length) % pathwayTabs.length;
        pathwayTabs[nextIdx].focus();
        activatePathway(pathwayTabs[nextIdx]);
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Junior College of Science Track Switcher
        (Grounded in verified 2025-26 Std. XII Unit Test Timetable)
     ------------------------------------------------------------------------ */
  const TRACKS = {
    cs: {
      title: "PCM + Computer Science",
      badge: "HSC Science · Bifocal",
      desc: "Designed for students aiming toward software engineering, electronics, robotics, and core engineering degrees, pairing Mathematics and Physics with deep theoretical and practical grounding in Computer Science I & II.",
      subjects: [
        ["English", "Prose, poetry, drama, formal writing skills & grammar"],
        ["Physics", "Rotational dynamics, mechanical properties, electricity & modern physics"],
        ["Chemistry", "Solid state, solutions, physical, inorganic & organic chemistry"],
        ["Mathematics", "Part I & Part II — calculus, vectors, matrices & probability"],
        ["Computer Science I", "Operating systems, data structures & programming"],
        ["Computer Science II", "Introduction to 8085 Microprocessor & digital logic"]
      ],
      outcomes: "B.E. / B.Tech (Computer, IT, Electronics, Mechanical), B.Sc. Computer Science, BCA, MHT-CET & JEE preparation."
    },
    it: {
      title: "PCM + Information Technology",
      badge: "HSC Science · Digital Track",
      desc: "Combines the core Physics, Chemistry, and Mathematics foundation with hands-on Information Technology and a modern language elective, ideal for students exploring web engineering, digital systems, and applied computing.",
      subjects: [
        ["English", "Prose, poetry, speech & virtual message drafting, book review"],
        ["Physics", "Rotational dynamics, mechanical properties & core HSC syllabus"],
        ["Chemistry", "Solid state, solutions, thermodynamics & reaction mechanisms"],
        ["Mathematics", "Part I & Part II — analytical geometry, differentiation & integration"],
        ["Information Technology", "Advanced Web Designing, client/server concepts & digital media"],
        ["Second Language", "Marathi or approved HSC elective as offered per batch"]
      ],
      outcomes: "Software & Web Engineering, B.Sc. IT, Data Science foundations, Design-Tech & MHT-CET pathways."
    },
    pcb: {
      title: "PCB + Languages & Geography",
      badge: "HSC Science · Life Sciences",
      desc: "Tailored for aspiring physicians, pharmacists, biotechnologists, and environmental scientists, blending Biology with Physics and Chemistry alongside Marathi and Geography as structured HSC electives.",
      subjects: [
        ["English", "Comprehension, literary analysis, writing skills & drama"],
        ["Physics", "Rotational dynamics, fluids, optics & electromagnetism"],
        ["Chemistry", "Solid state, solutions, biomolecules & chemical kinetics"],
        ["Biology", "Reproduction in lower & higher plants and animals, genetics & ecology"],
        ["Marathi", "Prose, poetry, grammar (Samas, idioms), essay & report writing"],
        ["Geography", "Population, settlement, human & physical geography studies"]
      ],
      outcomes: "MBBS, BDS, BAMS, B.Pharm, Biotechnology, Agriculture, Physiotherapy, Environmental Science & NEET preparation."
    }
  };

  const trackButtons = Array.from(document.querySelectorAll(".track-btn"));
  const trackPanel = document.getElementById("track-detail-panel");
  const trackTitle = document.getElementById("track-title");
  const trackBadge = document.getElementById("track-badge");
  const trackDesc = document.getElementById("track-desc");
  const trackBody = document.getElementById("track-subjects-body");
  const trackOutcomes = document.getElementById("track-outcomes");

  function renderTrack(key) {
    const data = TRACKS[key];
    if (!data || !trackBody) return;

    trackTitle.textContent = data.title;
    trackBadge.textContent = data.badge;
    trackDesc.textContent = data.desc;
    trackOutcomes.textContent = data.outcomes;

    trackBody.innerHTML = data.subjects
      .map(
        ([subject, focus]) =>
          `<tr><td>${subject}</td><td>${focus}</td></tr>`
      )
      .join("");

    // Replay subtle fade
    if (trackPanel && !prefersReducedMotion) {
      trackPanel.style.animation = "none";
      void trackPanel.offsetWidth;
      trackPanel.style.animation = "";
    }
  }

  trackButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      trackButtons.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      renderTrack(btn.dataset.track);
    });
  });

  renderTrack("cs");

  /* ------------------------------------------------------------------------
     7. Assessment Cadence Accordion
     ------------------------------------------------------------------------ */
  const accordionTriggers = Array.from(document.querySelectorAll(".accordion-trigger"));
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("aria-controls");
      const content = document.getElementById(targetId);
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      accordionTriggers.forEach((other) => {
        const otherContent = document.getElementById(other.getAttribute("aria-controls"));
        other.setAttribute("aria-expanded", "false");
        otherContent?.setAttribute("data-open", "false");
      });

      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        content?.setAttribute("data-open", "true");
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Admissions Document Readiness Checklist
     ------------------------------------------------------------------------ */
  const DOCS = {
    preprimary: [
      { id: "pp-birth", title: "Original Birth Certificate & Photocopy", note: "Issued by municipal / gram panchayat authority" },
      { id: "pp-photo", title: "Recent Passport-Size Photographs (4 copies)", note: "Student photographs plus parent ID photographs" },
      { id: "pp-aadhaar", title: "Child & Parent Aadhaar Card Copies", note: "Address and identity verification" },
      { id: "pp-addr", title: "Proof of Local Residence", note: "Utility bill, ration card, or rental agreement" },
      { id: "pp-health", title: "Immunization / Basic Health Record", note: "Helpful for school medical checkup records" }
    ],
    school: [
      { id: "sc-lc", title: "Original School Leaving Certificate (LC)", note: "With countersignature if transferring from outside district/board" },
      { id: "sc-report", title: "Previous Academic Year Report Card", note: "Passed progress sheet from last attended school" },
      { id: "sc-birth", title: "Birth Certificate Photocopy", note: "Matching name spelling across all records" },
      { id: "sc-aadhaar", title: "Student Aadhaar & UDISE / PEN Number", note: "Requested from previous school for SARAL portal transfer" },
      { id: "sc-photo", title: "Passport-Size Photographs (4 copies)", note: "Recent colour photographs in plain background" }
    ],
    hsc: [
      { id: "hs-ssc", title: "Std. X (SSC) Original Marksheet & Passing Certificate", note: "Board result copy accepted provisionally during initial intake" },
      { id: "hs-lc", title: "Original School Leaving Certificate (LC)", note: "Mandatory for final HSC enrollment confirmation" },
      { id: "hs-aadhaar", title: "Student Aadhaar Card Copy", note: "With linked mobile number if available" },
      { id: "hs-caste", title: "Caste / Eligibility Certificate (If Applicable)", note: "For applicable Maharashtra State Board category records" },
      { id: "hs-photo", title: "Passport-Size Photographs (4 copies)", note: "Plus migration certificate if joining from CBSE / ICSE" }
    ]
  };

  let activeWing = "hsc";
  const checkedDocs = new Set();
  const wingPills = Array.from(document.querySelectorAll(".wing-pill"));
  const docListEl = document.getElementById("doc-list");
  const progressText = document.getElementById("checklist-progress");
  const progressFill = document.getElementById("checklist-bar-fill");
  const resetBtn = document.getElementById("checklist-reset");

  function updateChecklistProgress() {
    const items = DOCS[activeWing];
    const doneCount = items.filter((item) => checkedDocs.has(item.id)).length;
    const pct = Math.round((doneCount / items.length) * 100);
    if (progressText) progressText.textContent = `${doneCount} / ${items.length} ready`;
    if (progressFill) progressFill.style.width = `${pct}%`;
  }

  function renderDocs() {
    if (!docListEl) return;
    const items = DOCS[activeWing];
    docListEl.innerHTML = items
      .map(
        (item) => `
          <label class="doc-item" for="chk-${item.id}">
            <input type="checkbox" id="chk-${item.id}" data-doc-id="${item.id}" ${checkedDocs.has(item.id) ? "checked" : ""} />
            <span class="doc-label">
              ${item.title}
              <span class="doc-note">${item.note}</span>
            </span>
          </label>
        `
      )
      .join("");

    docListEl.querySelectorAll("input[type='checkbox']").forEach((chk) => {
      chk.addEventListener("change", () => {
        if (chk.checked) checkedDocs.add(chk.dataset.docId);
        else checkedDocs.delete(chk.dataset.docId);
        updateChecklistProgress();
      });
    });

    updateChecklistProgress();
  }

  wingPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeWing = pill.dataset.wing;
      wingPills.forEach((p) => p.setAttribute("aria-pressed", String(p === pill)));
      renderDocs();
    });
  });

  resetBtn?.addEventListener("click", () => {
    DOCS[activeWing].forEach((item) => checkedDocs.delete(item.id));
    renderDocs();
    showToast("Checklist cleared for this division.");
  });

  renderDocs();

  /* ------------------------------------------------------------------------
     9. Campus Photo Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    if (lightboxCap) lightboxCap.textContent = caption;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.dataset.lightbox, el.dataset.caption || "");
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ------------------------------------------------------------------------
     10. Copy Campus Address Button
     ------------------------------------------------------------------------ */
  const copyAddrBtn = document.getElementById("copy-address-btn");
  copyAddrBtn?.addEventListener("click", async () => {
    const addr =
      "Parents' Association English School & Jr. College of Science, 166/6, Parents Association School Road, Radhika Nagar / Giriraj Nagari, Near Shahunagar, Godoli, Satara, Maharashtra 415002 (Plus Code: MXHV+277)";
    try {
      await navigator.clipboard.writeText(addr);
      showToast("Campus address copied to clipboard.");
    } catch {
      showToast("Address: 166/6, Radhika Nagar, Shahunagar, Satara 415002");
    }
  });

  /* ------------------------------------------------------------------------
     11. Enquiry Form Validation & Receipt Modal
     ------------------------------------------------------------------------ */
  const form = document.getElementById("enquiry-form");
  const receiptModal = document.getElementById("receipt-modal");
  const receiptClose = document.getElementById("receipt-close");
  const receiptRef = document.getElementById("receipt-ref");
  const receiptSummary = document.getElementById("receipt-summary");
  const receiptCopyBtn = document.getElementById("receipt-copy-btn");
  const receiptPrintBtn = document.getElementById("receipt-print-btn");

  let latestReceiptText = "";

  function setFieldError(input, message) {
    const field = input.closest(".form-field");
    if (!field) return;
    field.classList.toggle("has-error", Boolean(message));
    const err = field.querySelector(".form-error");
    if (err) err.textContent = message;
  }

  function closeReceipt() {
    if (!receiptModal) return;
    receiptModal.classList.remove("is-open");
    receiptModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("parent-name");
    const phoneInput = document.getElementById("parent-phone");
    const studentInput = document.getElementById("student-name");
    const wingInput = document.getElementById("admission-wing");
    const msgInput = document.getElementById("enquiry-message");

    let valid = true;

    const parentName = nameInput.value.trim();
    if (parentName.length < 2) {
      setFieldError(nameInput, "Please enter parent or guardian name.");
      valid = false;
    } else {
      setFieldError(nameInput, "");
    }

    const rawPhone = phoneInput.value.replace(/\D/g, "");
    if (rawPhone.length < 10) {
      setFieldError(phoneInput, "Please enter a valid 10-digit mobile number.");
      valid = false;
    } else {
      setFieldError(phoneInput, "");
    }

    if (!wingInput.value) {
      setFieldError(wingInput, "Please select a division or Science track.");
      valid = false;
    } else {
      setFieldError(wingInput, "");
    }

    if (!valid) return;

    const refCode = `PAES-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const studentName = studentInput.value.trim() || "Not specified";
    const notes = msgInput.value.trim() || "Requesting fee schedule and campus visit details.";

    latestReceiptText = [
      `Reference: ${refCode}`,
      `Parent / Guardian: ${parentName}`,
      `Contact Phone: ${phoneInput.value.trim()}`,
      `Student Name: ${studentName}`,
      `Division / Stream: ${wingInput.value}`,
      `Enquiry Notes: ${notes}`,
      `Campus Office: +91 2162 295188 · Shahunagar, Satara 415002`
    ].join("\n");

    if (receiptRef) receiptRef.textContent = refCode;
    if (receiptSummary) receiptSummary.textContent = latestReceiptText;
    if (receiptModal) {
      receiptModal.classList.add("is-open");
      receiptModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    form.reset();
  });

  receiptClose?.addEventListener("click", closeReceipt);
  receiptModal?.addEventListener("click", (e) => {
    if (e.target === receiptModal) closeReceipt();
  });

  receiptCopyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(latestReceiptText);
      showToast("Enquiry brief copied to clipboard.");
    } catch {
      showToast("Select and copy the brief text shown above.");
    }
  });

  receiptPrintBtn?.addEventListener("click", () => window.print());

  /* Global Escape key handler */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      closeLightbox();
      closeReceipt();
    }
  });
})();

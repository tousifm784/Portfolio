document.addEventListener("DOMContentLoaded", () => {
  /* 1. Top Scroll Progress Bar */
  const scrollProgress = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;
  });

  /* 2. Mobile Menu Toggle */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  /* 3. Typing Role Animation */
  const roles = [
    "Data_&_Web_Research Specialist",
    "B2B_Lead_Generation_Expert",
    "Excel_&_Data_Cleaning Analyst",
    "AI_Evaluator_&_Multilingual_Linguist",
    "Vibe_Coder_&_Devloper"
  ];
  const typedEl = document.getElementById("typedRole");
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function typeLoop() {
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeLoop, 350);
        return;
      }
      setTimeout(typeLoop, 32);
    } else {
      charIdx++;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(typeLoop, 2200);
        return;
      }
      setTimeout(typeLoop, 55);
    }
  }
  setTimeout(typeLoop, 2000);

  /* 4. Scroll Reveal + Animated Counters */
  const reveals = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll(".metric-val");
  let countersStarted = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          if (!countersStarted && entry.target.closest(".hero-content")) {
            countersStarted = true;
            animateCounters();
          }
        }
      });
    },
    { threshold: 0.14 }
  );

  reveals.forEach((el) => observer.observe(el));

  function animateCounters() {
    counters.forEach((counter) => {
      const target = Number(counter.dataset.target);
      const suffix = counter.dataset.suffix || "";
      let count = 0;
      const step = Math.max(1, Math.ceil(target / 35));
      const timer = setInterval(() => {
        count += step;
        if (count >= target) {
          counter.textContent = `${target}${suffix}`;
          clearInterval(timer);
        } else {
          counter.textContent = `${count}${suffix}`;
        }
      }, 30);
    });
  }

  /* 5. Spotlight Hover Glow on Cards */
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  /* 6. Interactive Data-Node Network Canvas (Hero Graphic) */
  const canvas = document.getElementById("networkCanvas");
  const ctx = canvas.getContext("2d");
  let nodes = [];
  const mouse = { x: null, y: null };

  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const count = Math.min(55, Math.floor((canvas.width * canvas.height) / 16000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.2
    }));
  }

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  function drawNetwork() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(34, 211, 238, 0.7)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 125) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 125) * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (mouse.x !== null) {
        const mDist = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (mDist < 150) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - mDist / 150) * 0.38})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawNetwork);
  }

  resizeCanvas();
  drawNetwork();

  /* 7. Sample Dataset Preview Modal */
  const samples = {
    leads: {
      badge: "B2B Lead Generation • .XLSX",
      title: "SaaS Decision-Maker Prospect Sample",
      desc: "Standardized columns, verified business emails, and zero duplicate entries ready for CRM import.",
      headers: ["Company", "Contact Name", "Role", "Verified Email", "Location"],
      rows: [
        ["CloudPulse AI", "Sarah Jenkins", "VP Marketing", "s.jenkins@cloudpulse.io", "Austin, TX"],
        ["MetricFlow", "Daniel Weber", "Founder & CEO", "dweber@metricflow.co", "London, UK"],
        ["StackHarbor", "Priya Nair", "Head of Ops", "priya@stackharbor.com", "Toronto, CA"]
      ]
    },
    ecommerce: {
      badge: "Data Consolidation • Google Sheets",
      title: "Multi-Source E-Commerce Price Audit Sample",
      desc: "Normalized SKUs merged from 4 competitor stores with clean currency formatting and stock alerts.",
      headers: ["SKU Code", "Product Title", "Store A", "Store B", "Price Delta"],
      rows: [
        ["EL-4092", "Wireless ANC Headphones", "$149.00", "$139.00", "-$10.00"],
        ["EL-5180", "USB-C 100W GaN Charger", "$54.00", "$54.00", "$0.00"],
        ["EL-6211", "4K Webcam Pro", "$179.00", "$164.50", "-$14.50"]
      ]
    },
    ai: {
      badge: "AI Evaluation & Linguistics • JSON / CSV",
      title: "Multilingual AI Prompt & Response Grading Sample",
      desc: "Structured evaluation across English, Hindi, and Urdu checking factuality, tone, and translation fluency.",
      headers: ["Prompt ID", "Language", "Task Type", "Accuracy Score", "Evaluator Note"],
      rows: [
        ["PR-101", "English", "Summarization", "5 / 5", "Concise, zero hallucinations"],
        ["PR-102", "Hindi", "EN → HI Translation", "5 / 5", "Natural formal tone preserved"],
        ["PR-103", "Urdu", "Context QA", "4.5 / 5", "Accurate facts; minor phrasing fix"]
      ]
    }
  };

  const modal = document.getElementById("sampleModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalTable = document.getElementById("modalTable");

  document.querySelectorAll(".sample-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = samples[btn.dataset.sample];
      if (!data) return;
      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;

      const thead = `<thead><tr>${data.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${data.rows
        .map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      modalTable.innerHTML = thead + tbody;

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  document.getElementById("modalClose").addEventListener("click", () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  });


  
  /* 8. Strict Schema Validation & Google Apps Script Handler */
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const submitBtn = document.getElementById("submitBtn");
  const projectDetails = document.getElementById("projectDetails");
  const charCounter = document.getElementById("charCounter");

  // Paste your deployed Google Apps Script Web App URL inside the quotes below
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbza9y20kvHJIZPx-vTkoqiUTp4-lWiVquf9QPqtdmgFIe6x05R2yNcBkForbJOsYoZu/exec";

  // Live character counter for Project Brief
  projectDetails.addEventListener("input", () => {
    const len = projectDetails.value.length;
    charCounter.textContent = `TEXT • 15–1000 chars (${len}/1000)`;
  });

  // Strict Email Regex: allows gmail.com, outlook.com, and any valid custom company domain (e.g. name@company.co.in)
  const strictEmailRegex = /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
  const nameRegex = /^[A-Za-z0-9\s.\-&']{2,60}$/;

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    formFeedback.className = "form-feedback";
    formFeedback.textContent = "";

    const nameInput = document.getElementById("clientName");
    const emailInput = document.getElementById("clientEmail");
    const rowsInput = document.getElementById("rowEstimate");

    [nameInput, emailInput, rowsInput, projectDetails].forEach((el) => el.classList.remove("invalid"));

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const rowsVal = rowsInput.value.trim();
    const message = projectDetails.value.trim();

    if (!nameRegex.test(name)) {
      nameInput.classList.add("invalid");
      formFeedback.classList.add("error");
      formFeedback.textContent = "Name must be 2–60 characters (letters, numbers, spaces, -, &, . only).";
      nameInput.focus();
      return;
    }

    if (!strictEmailRegex.test(email) || email.includes("..")) {
      emailInput.classList.add("invalid");
      formFeedback.classList.add("error");
      formFeedback.textContent = "Please enter a valid email address (e.g., name@gmail.com, name@outlook.com, or name@company.com).";
      emailInput.focus();
      return;
    }

    if (rowsVal !== "" && (!/^\d+$/.test(rowsVal) || Number(rowsVal) < 1 || Number(rowsVal) > 1000000)) {
      rowsInput.classList.add("invalid");
      formFeedback.classList.add("error");
      formFeedback.textContent = "Estimated Records must be a whole number between 1 and 1,000,000.";
      rowsInput.focus();
      return;
    }

    if (message.length < 15 || message.length > 1000) {
      projectDetails.classList.add("invalid");
      formFeedback.classList.add("error");
      formFeedback.textContent = "Project Brief must be between 15 and 1,000 characters.";
      projectDetails.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const formData = new FormData(contactForm);

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData
      });

      formFeedback.classList.add("success");
      formFeedback.textContent = `Thank you, ${name}! Your inquiry has been sent directly to Tousif's inbox.`;
      contactForm.reset();
      charCounter.textContent = "TEXT • 15–1000 chars (0/1000)";
    } catch (error) {
      formFeedback.classList.add("error");
      formFeedback.textContent = "Could not send right now. Please click Email or WhatsApp on the left.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Project Inquiry";
    }
  });
});
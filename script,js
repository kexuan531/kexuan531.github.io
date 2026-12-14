const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const projectDetails = {
  academic: {
    title: "Student Academic Performance Assistant System",
    description: "A coursework project about organising student assessment information and calculating weighted marks and grades. The work focuses on understanding the grading process, expressing the logic clearly and presenting the steps through a structured flowchart.",
    tags: ["Academic coursework", "Weighted marks", "Grading logic", "Flowchart"]
  },
  digital: {
    title: "SCST1133 Digital Tools",
    description: "A collection of coursework and learning activities for SCST1133. This repository documents practical work and my learning progress in digital tools related to the Data Engineering ecosystem.",
    tags: ["SCST1133", "Digital tools", "GitHub"],
    url: "https://github.com/kexuan531/SCST1133-digital-tools"
  },
  portfolio: {
    title: "Personal Portfolio Website",
    description: "This website introduces me, shares my academic background and highlights selected work. It is built with HTML, CSS and JavaScript, with responsive layouts and interactive navigation and project details.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive design"]
  }
};

const dialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogMeta = document.querySelector("#dialog-meta");
const dialogLink = document.querySelector("#dialog-link");
const dialogClose = document.querySelector(".dialog-close");

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", () => {
    const details = projectDetails[card.dataset.project];
    if (!details || !dialog) return;

    dialogTitle.textContent = details.title;
    dialogDescription.textContent = details.description;
    dialogMeta.replaceChildren();

    details.tags.forEach((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      dialogMeta.appendChild(item);
    });

    if (details.url) {
      dialogLink.href = details.url;
      dialogLink.hidden = false;
    } else {
      dialogLink.hidden = true;
      dialogLink.removeAttribute("href");
    }

    dialog.showModal();
  });
});

if (dialogClose && dialog) {
  dialogClose.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Gentle reveal effect as sections enter the viewport.
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-grid, .timeline-item, .project-card, .skill-group, .contact-inner > *"
);
revealTargets.forEach((item) => item.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((item) => observer.observe(item));
} else {
  revealTargets.forEach((item) => item.classList.add("is-visible"));
}

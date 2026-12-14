
// Display current year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile menu after clicking a navigation link
document.querySelectorAll(".site-nav a").forEach(link => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Project information
const projectDetails = {
  academic: {
    title: "Student Academic Performance Assistant System",
    description:
      "This academic project focuses on calculating weighted marks and applying grading logic to help present student academic performance. My contribution includes working on the weighted calculation process and developing the pseudocode and flowchart.",
    tags: ["Academic Project", "Problem Solving", "Flowchart"]
  },

  digital: {
    title: "SCST1133 Digital Tools",
    description:
      "This coursework documents my learning activities in the Data Engineering Ecosystem. It reflects my understanding of digital tools and how they support learning, communication and technology-related work.",
    tags: ["SCST1133", "Digital Tools", "Coursework"]
  },

  portfolio: {
    title: "Personal Portfolio Website",
    description:
      "This website is my personal e-portfolio. It was developed using HTML, CSS and JavaScript to introduce my background, present selected work and document my learning journey.",
    tags: ["HTML", "CSS", "JavaScript"]
  }
};

// Project popup elements
const projectDialog = document.getElementById("project-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogDescription = document.getElementById("dialog-description");
const dialogMeta = document.getElementById("dialog-meta");
const dialogClose = document.querySelector(".dialog-close");

// Open project popup
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const project = projectDetails[card.dataset.project];

    if (!project) return;

    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;

    dialogMeta.innerHTML = "";

    project.tags.forEach(tag => {
      const span = document.createElement("span");
      span.textContent = tag;
      dialogMeta.appendChild(span);
    });

    projectDialog.showModal();
  });
});

// Close popup button
dialogClose.addEventListener("click", () => {
  projectDialog.close();
});

// Close popup when clicking outside
projectDialog.addEventListener("click", event => {
  if (event.target === projectDialog) {
    projectDialog.close();
  }
});

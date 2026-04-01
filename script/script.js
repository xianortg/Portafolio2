const projects = [
  {
    title: "Club Arenal",
    description: "Página web estática para un equipo de fútbol local.",
    tags: ["JS", "HTML", "CSS"],
    github: "https://clubarenal1989.online/"
  },
  {
    title: "Sweet Barber",
    description: "Página web para una barbería.",
    tags: ["JS", "HTML", "CSS"],
    github: "https://xianortg.github.io/sweetbarber/"
  }
];

const skills = [
  { category: "Frontend", items: ["React", "TypeScript", "TailwindCSS", "Next.js"] },
  { category: "Backend", items: ["Node.js", "Python", "PostgreSQL", "REST APIs"] },
  { category: "Herramientas", items: ["Git", "Docker", "Figma", "VS Code"] }
];

// Render Projects
const projectsGrid = document.getElementById("projects-grid");

projects.forEach((project, i) => {
  const card = document.createElement("div");
  card.className = "project-card";
  card.style.transitionDelay = `${i * 100}ms`;

  const linksHtml = [
    project.github ? `<a href="${project.github}">GitHub</a>` : "",
    project.live ? `<a href="${project.live}">Live ↗</a>` : ""
  ].join("");

  card.innerHTML = `
    <div class="project-header">
      <h3>${project.title}</h3>
      <div class="project-links">${linksHtml}</div>
    </div>
    <p>${project.description}</p>
    <div class="tags">
      ${project.tags.map(t => `<span class="tag">${t}</span>`).join("")}
    </div>
  `;

  projectsGrid.appendChild(card);
});

// Render Skills
const skillsGrid = document.getElementById("skills-grid");

skills.forEach(group => {
  const div = document.createElement("div");
  div.className = "skill-group";
  div.innerHTML = `
    <h3>${group.category}</h3>
    <ul>${group.items.map(item => `<li>${item}</li>`).join("")}</ul>
  `;
  skillsGrid.appendChild(div);
});

// Scroll Animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".project-card").forEach(card => observer.observe(card));

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

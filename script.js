const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const expanded = navLinks.classList.contains("active");
    hamburger.setAttribute("aria-expanded", expanded ? "true" : "false");
  });
}

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks) {
      navLinks.classList.remove("active");
    }
    if (hamburger) {
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
});

function setActive() {
  let current = "";

  sections.forEach((section) => {
    const top = section.offsetTop - 140;
    const height = section.offsetHeight;

    if (window.scrollY >= top && window.scrollY < top + height) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").substring(1) === current) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActive);
window.addEventListener("load", setActive);

const projectsList = [
  {
    title: "HealthVision Mobile App",
    desc: "AI-powered mobile health monitoring application with symptom checking chatbot, skin type detection, myopia assessment, real-time heart rate monitoring, reminders, and doctor consultation redirection.",
    tech: ["React Native", "Python", "Flask", "Firebase", "AI", "CNN"],
   
  },
  {
    title: "Attendance Management System",
    desc: "Designed and developed a structured attendance system based on 3-Tier Architecture and MVC for scalability, maintainability, and organized data handling.",
    tech: ["C#", ".NET", "MVC", "SQL", "3-Tier"],
    
  },
  {
    title: "Online Reservation System",
    desc: "Created a reservation system using OOP and Advanced OOP principles such as inheritance and encapsulation for reusable and well-organized code.",
    tech: ["OOP", "C++", "Java"],
    
  },
  {
    title: "Cake Bakery Website",
    desc: "Developed a responsive bakery website focused on user experience, SEO, dynamic content, and database integration.",
    tech: ["HTML", "CSS", "PHP", "SEO", "Database"],
    
  }
];

const projectsGrid = document.getElementById("projectsGrid");

if (projectsGrid) {
  projectsGrid.innerHTML = projectsList
    .map(
      (project) => `
        <div class="project-card">
          <div class="project-img">
            <i class="fas fa-code-branch"></i>
          </div>
          <div class="project-info">
            <h3>${project.title}</h3>
            <p>${project.desc}</p>
            <div class="tech-stack">
              ${project.tech.map((tech) => `<span>${tech}</span>`).join("")}
            </div>
            
          </div>
        </div>
      `
    )
    .join("");
}

function sendEmail(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields.");
    return;
  }

  const subject = `Message from ${name}`;
  const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;

  window.location.href = `mailto:maheenkhan29007@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  document.getElementById("contactForm").reset();
}
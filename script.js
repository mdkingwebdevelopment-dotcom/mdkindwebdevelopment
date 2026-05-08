const projects = [
  {
    title: "My First Portfolio Project (Demo)",
    desc: "A fake demo project I added to showcase layout, animation, and UI style for my very first portfolio.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    link: "#"
  },
  {
    title: "Landing Page Concept (Fake)",
    desc: "Practice concept for a futuristic landing page with neon visual language and smooth interactions.",
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80",
    link: "#"
  },
  {
    title: "UI Motion Study (Fake)",
    desc: "Experiment project focused on hover tilt, floating cards, and motion timing refinement.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    link: "#"
  }
];

const grid = document.getElementById("projectsGrid");
projects.forEach((project) => {
  const article = document.createElement("article");
  article.className = "project-card glass reveal";
  article.innerHTML = `
    <img class="project-cover" src="${project.image}" alt="${project.title}" loading="lazy" />
    <div class="project-body">
      <h3>${project.title}</h3>
      <p>${project.desc}</p>
      <a class="project-link" href="${project.link}" target="_blank" rel="noopener noreferrer">View Project <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
    </div>
  `;
  grid.appendChild(article);
});

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  navLinks.classList.toggle("open");
});

document.getElementById("year").textContent = String(new Date().getFullYear());

const loader = document.getElementById("loader");
window.addEventListener("load", () => {
  gsap.to(loader, { opacity: 0, duration: 0.6, onComplete: () => (loader.style.display = "none") });
});

gsap.registerPlugin(ScrollTrigger);
gsap.from(".hero-tag, .hero-title, .hero-subtitle, .hero-desc, .hero-cta", {
  opacity: 0,
  y: 24,
  duration: 0.8,
  stagger: 0.1,
  ease: "power2.out"
});

gsap.to(".hero-title .moving-name", {
  duration: 6,
  repeat: -1,
  ease: "none",
  keyframes: [
    { x: 0, y: -12, duration: 1.5 },   // top
    { x: 12, y: 0, duration: 1.5 },    // right
    { x: 0, y: 12, duration: 1.5 },    // bottom
    { x: -12, y: 0, duration: 1.5 }    // left
  ]
});

gsap.to(".orb-1", { y: -24, duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut" });
gsap.to(".orb-2", { y: 18, x: -18, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
gsap.to(".orb-3", { y: -16, x: 16, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });

gsap.utils.toArray(".float-card").forEach((card, index) => {
  const delay = Number(card.dataset.floatDelay || index * 0.2);
  gsap.to(card, {
    y: -14,
    duration: 2.8 + index * 0.5,
    repeat: -1,
    yoyo: true,
    delay,
    ease: "sine.inOut"
  });
});

gsap.utils.toArray(".reveal").forEach((item) => {
  gsap.to(item, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: item,
      start: "top 85%"
    }
  });
});

const cards = document.querySelectorAll(".project-card");
cards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
});

const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const phone = String(data.get("phone") || "").trim();

  if (!name || !email || !message || !phone) {
    toast.querySelector("span").textContent = "Please complete all fields.";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
    return;
  }

  const whatsappNumber = "956621432";
  const whatsappText =
    `Hi Dhinesh, I am contacting you from your portfolio.%0A%0A` +
    `Name: ${encodeURIComponent(name)}%0A` +
    `Email: ${encodeURIComponent(email)}%0A` +
    `Phone: ${encodeURIComponent(phone)}%0A` +
    `Message: ${encodeURIComponent(message)}`;

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  toast.querySelector("span").textContent = "Opening WhatsApp chat...";
  toast.classList.add("show");
  contactForm.reset();
  setTimeout(() => toast.classList.remove("show"), 2200);
});

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
const pointer = { x: -9999, y: -9999 };
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  const count = Math.min(120, Math.floor((window.innerWidth * window.innerHeight) / 18000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: Math.random() * 1.8 + 0.6
  }));
}

function renderParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    const dx = pointer.x - p.x;
    const dy = pointer.y - p.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 0 && dist < 120) {
      p.vx -= (dx / dist) * 0.008;
      p.vy -= (dy / dist) * 0.008;
    }

    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.99;
    p.vy *= 0.99;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.fillStyle = "rgba(173, 220, 255, 0.75)";
    ctx.shadowColor = "rgba(0, 245, 255, 0.5)";
    ctx.shadowBlur = 8;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(renderParticles);
}

resizeCanvas();
createParticles();
renderParticles();
window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});
window.addEventListener("mousemove", (event) => {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
});
window.addEventListener("mouseleave", () => {
  pointer.x = -9999;
  pointer.y = -9999;
});

if (window.matchMedia("(hover: hover)").matches) {
  const dot = document.getElementById("cursorDot");
  const glow = document.getElementById("cursorGlow");
  const moveDotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
  const moveDotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
  const moveGlowX = gsap.quickTo(glow, "x", { duration: 0.18, ease: "power2.out" });
  const moveGlowY = gsap.quickTo(glow, "y", { duration: 0.18, ease: "power2.out" });

  window.addEventListener("mousemove", (event) => {
    moveDotX(event.clientX - 4);
    moveDotY(event.clientY - 4);
    moveGlowX(event.clientX - 17);
    moveGlowY(event.clientY - 17);
  });
}

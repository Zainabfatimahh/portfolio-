// ===== NAVIGATION =====

const nav = document.querySelector(".nav");
const menuBtn = document.querySelector(".menu-btn");

menuBtn?.addEventListener("click", () => nav.classList.toggle("open"));

document.querySelectorAll("nav a").forEach(a =>
  a.addEventListener("click", () => nav.classList.remove("open"))
);


// ===== SCROLL ANIMATIONS =====

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: .1 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));


// ===== PROJECT FILTER =====

const filterButtons = document.querySelectorAll(".filter button");
const projects = document.querySelectorAll(".project");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const type = btn.dataset.filter;

    projects.forEach(p => {
      p.style.display =
        (type === "all" || p.dataset.type === type) ? "block" : "none";
    });
  });
});


// ===== BEHANCE MODAL =====

const modal = document.getElementById("behanceModal");

const openModal = () => {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

document.getElementById("behanceOpen")?.addEventListener("click", openModal);
document.getElementById("behanceOpen2")?.addEventListener("click", openModal);
document.getElementById("modalClose")?.addEventListener("click", closeModal);
document.getElementById("modalX")?.addEventListener("click", closeModal);

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});


// ===== CURSOR GLOW =====

const glow = document.querySelector(".cursor-glow");

window.addEventListener("pointermove", e => {
  if (glow) {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  }
});


// ===== ANIMATED GIRL - EYES & FACE FOLLOW CURSOR =====

const girl = document.getElementById("cursorGirl");
const girlHead = document.getElementById("girlHead");
const girlEyes = document.getElementById("girlEyes");

if (girl && girlHead && girlEyes) {

  window.addEventListener("pointermove", e => {

    const rect = girl.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height * 0.45;

    const x = (e.clientX - centerX) / (window.innerWidth / 2);
    const y = (e.clientY - centerY) / (window.innerHeight / 2);

    const moveX = Math.max(-1, Math.min(1, x));
    const moveY = Math.max(-1, Math.min(1, y));

    // Eyes follow cursor
    girlEyes.style.transform =
      `translate(${moveX * 6}px, ${moveY * 5}px)`;

    // Face turns toward cursor
    girlHead.style.transform =
      `rotate(${moveX * 8}deg) translate(${moveX * 3}px, ${moveY * 3}px)`;

  });

}

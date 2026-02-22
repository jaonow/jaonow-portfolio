const preloader = document.getElementById("preloader");
const site = document.getElementById("site");

window.addEventListener("load", () => {
  setTimeout(() => {
    preloader.classList.add("is-done");
    site.classList.remove("is-hidden");
  }, 1400);
});

const cursor = document.querySelector(".custom-cursor");
const ring = document.querySelector(".cursor-ring");
let mx = window.innerWidth / 2;
let my = window.innerHeight / 2;
let cx = mx;
let cy = my;

window.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
});

function animateCursor() {
  cx += (mx - cx) * 0.18;
  cy += (my - cy) * 0.18;
  cursor.style.transform = `translate3d(${cx - 5}px, ${cy - 5}px, 0)`;
  ring.style.transform = `translate3d(${cx - 17}px, ${cy - 17}px, 0)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

const interactiveTargets = document.querySelectorAll("a, button, [data-magnetic], .skill-card");
interactiveTargets.forEach((el) => {
  el.addEventListener("mouseenter", () => document.body.classList.add("cursor-active"));
  el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-active"));
});

const skillCards = document.querySelectorAll(".skill-card");
skillCards.forEach((card) => {
  card.addEventListener("mouseenter", () => document.body.classList.add("has-skill-hover"));
  card.addEventListener("mouseleave", () => document.body.classList.remove("has-skill-hover"));
});

const magneticItems = document.querySelectorAll("[data-magnetic]");
magneticItems.forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "translate(0px, 0px)";
  });
});

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  {
    threshold: 0.16,
  }
);

reveals.forEach((el) => revealObserver.observe(el));

const track = document.getElementById("story-track");
const scrollSection = document.getElementById("story-scroll");

function updateHorizontalTrack() {
  if (!track || !scrollSection) return;
  const rect = scrollSection.getBoundingClientRect();
  const maxShift = track.scrollWidth - scrollSection.clientWidth;
  const progress = Math.min(Math.max((-rect.top + window.innerHeight * 0.45) / (window.innerHeight + rect.height), 0), 1);
  track.style.transform = `translateX(${-maxShift * progress}px)`;
}

const heroParallaxParts = document.querySelectorAll(".hero-script");
function updateParallax() {
  const y = window.scrollY;
  heroParallaxParts.forEach((el, i) => {
    const speed = (i + 1) * 0.04;
    el.style.transform = `translateY(${y * speed}px)`;
  });
}

function onScroll() {
  updateHorizontalTrack();
  updateParallax();
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", updateHorizontalTrack);
updateHorizontalTrack();

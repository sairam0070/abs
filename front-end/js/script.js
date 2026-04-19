AOS.init();

/* BACK TO TOP */
const btn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
if (window.scrollY > 300) {
btn.style.display = "block";
} else {
btn.style.display = "none";
}
});

function scrollToTop() {
window.scrollTo({ top: 0, behavior: "smooth" });
}
let started = false;

function animateCounters() {
  document.querySelectorAll(".counter").forEach(counter => {
    const target = +counter.getAttribute("data-target");
    let count = 0;

    const speed = target / 120;

    const update = () => {
      count += speed;

      if (count >= target) {
        counter.innerText = target + "+";
      } else {
        counter.innerText = Math.floor(count);
        requestAnimationFrame(update);
      }
    };

    update();
  });
}

window.addEventListener("scroll", () => {
  const section = document.getElementById("stats");
  if (!section) return;

  const top = section.getBoundingClientRect().top;

  if (top < window.innerHeight - 100 && !started) {
    animateCounters();
    started = true;
  }
});

const starsContainer = document.getElementById("stars");

function criarEstrela() {
  const star = document.createElement("div");
  star.classList.add("star");

  const size = Math.random() * 2.5 + 1;
  star.style.width  = size + "px";
  star.style.height = size + "px";
  star.style.left   = Math.random() * 100 + "vw";

  const duration = Math.random() * 5 + 3;
  star.style.animationDuration = duration + "s";

  starsContainer.appendChild(star);
  setTimeout(() => star.remove(), duration * 1000);
}

setInterval(criarEstrela, 150);

// ── botão voltar ao topo ──
const btnTopo = document.createElement("button");
btnTopo.id = "btn-topo";
btnTopo.textContent = "↑";
btnTopo.setAttribute("aria-label", "Voltar ao topo");
document.body.appendChild(btnTopo);

window.addEventListener("scroll", () => {
  btnTopo.style.display = window.scrollY > 300 ? "flex" : "none";
});

btnTopo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ── destaque do link ativo na nav ──
const sections   = document.querySelectorAll("section[id]");
const navLinks   = document.querySelectorAll("nav a");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute("href") === "#" + entry.target.id
          ? "#b388ff"
          : "#ccc";
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => observer.observe(sec));
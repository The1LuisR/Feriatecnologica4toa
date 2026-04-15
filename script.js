// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('nav-hamburger');
const mobileOverlay = document.getElementById('nav-mobile-overlay');

if (hamburger && mobileOverlay) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileOverlay.classList.contains('open');
    if (isOpen) {
      mobileOverlay.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.textContent = '☰';
      document.body.style.overflow = '';
    } else {
      mobileOverlay.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.textContent = '✕';
      document.body.style.overflow = 'hidden';
    }
  });
  mobileOverlay.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileOverlay.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.textContent = '☰';
      document.body.style.overflow = '';
    });
  });
}

const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = Math.round(rx) + 'px';
  ring.style.top = Math.round(ry) + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(r => revealObserver.observe(r));

function animateCount(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const suffix = el.dataset.suffix || '+';
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + suffix;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    }
  }, 16);
}

const statsEl = document.getElementById('stats');
if (statsEl) {
  let animated = false;
  const statsNums = document.querySelectorAll('.stat-num[data-target]');
  const statsObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      statsNums.forEach(el => animateCount(el, parseInt(el.dataset.target), 1200));
    }
  }, { threshold: 0.3 });
  statsObs.observe(statsEl);
}

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === currentPage) a.classList.add('active');
});

function handleSubmit() {

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const tipo = document.getElementById("tipo").value;
  const presupuesto = document.getElementById("presupuesto").value;
  const mensaje = document.getElementById("mensaje").value.trim();

  const boton = document.querySelector(".btn-primary");

  if (!nombre || !email || !mensaje) {
    alert("❌ Completa los campos obligatorios");
    return;
  }

  boton.disabled = true;
  boton.innerText = "Enviando...";

  const formData = new FormData();

  formData.append("nombre", nombre);
  formData.append("email", email);
  formData.append("tipo", tipo);
  formData.append("presupuesto", presupuesto);
  formData.append("mensaje", mensaje);

  fetch("https://formspree.io/f/xaqlggrp", {
    method: "POST",
    body: formData,
    headers: {
      "Accept": "application/json"
    }
  })
  .then(res => {

    if (!res.ok) throw new Error();

    document.getElementById("form-success").style.display = "block";

    boton.innerText = "✓ Enviado";
    boton.style.background = "#22c55e";

    document.getElementById("nombre").value = "";
    document.getElementById("email").value = "";
    document.getElementById("tipo").value = "";
    document.getElementById("presupuesto").value = "";
    document.getElementById("mensaje").value = "";

    setTimeout(() => {
      boton.disabled = false;
      boton.innerText = "Enviar mensaje →";
    }, 3000);

  })
  .catch(() => {

    alert("❌ Error al enviar");

    boton.disabled = false;
    boton.innerText = "Enviar mensaje →";

  });

const isMobile = window.matchMedia("(max-width: 768px)").matches;


if (!isMobile) {
  const cursor = document.getElementById("cursor");
  const ring = document.getElementById("cursor-ring");

  document.addEventListener("mousemove", (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
} else {
  // eliminar cursor en móvil
  document.getElementById("cursor")?.remove();
  document.getElementById("cursor-ring")?.remove();
}


const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: isMobile ? 0.1 : 0.2
  }
);

reveals.forEach((el) => revealObserver.observe(el));


const counters = document.querySelectorAll(".stat-num");

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.getAttribute("data-target");
        const suffix = el.getAttribute("data-suffix") || "";
        let count = 0;

        const speed = isMobile ? 40 : 20;
        const increment = target / speed;

        const update = () => {
          count += increment;
          if (count < target) {
            el.innerText = Math.floor(count) + suffix;
            requestAnimationFrame(update);
          } else {
            el.innerText = target + suffix;
          }
        };

        update();
        observer.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach((c) => counterObserver.observe(c));


const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.style.background = "rgba(10,10,15,0.7)";
    nav.style.backdropFilter = "blur(10px)";
  } else {
    nav.style.background = "transparent";
    nav.style.backdropFilter = "none";
  }
});


if (isMobile) {
  document.querySelectorAll(".orb").forEach(el => {
    el.style.display = "none";
  });

  document.querySelectorAll(".stack-track").forEach(el => {
    el.style.animationDuration = "40s";
  });
}

}


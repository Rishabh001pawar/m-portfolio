      AOS.init({ duration: 800, once: true, offset: 50 });
      feather.replace();

      // --- The Aurora Spotlight Effect ---
      const body = document.body;
      body.addEventListener("mousemove", e => {
        body.style.setProperty("--x", e.clientX + "px");
        body.style.setProperty("--y", e.clientY + "px");
      });

      // --- Active Nav Link on Scroll ---
      const sections = document.querySelectorAll("section[id]");
      const navLinks = document.querySelectorAll("nav a.group");

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const id = entry.target.getAttribute("id");
            const navLink = document.querySelector(`nav a[href="#${id}"]`);

            if (entry.isIntersecting) {
               navLinks.forEach(link => link.classList.remove('active'));
               if (navLink) {
                 navLink.classList.add("active");
               }
            }
          });
        },
        { rootMargin: "-30% 0px -70% 0px" } // trigger when section is in the middle 40% of the viewport
      );

      sections.forEach((section) => {
        observer.observe(section);
      });
      
      // Set initial active link
       window.addEventListener('load', () => {
          document.querySelector('nav a.group').classList.add('active');
       });

      // --- Scroll reveal animation for mobile ---
      function revealOnScroll() {
        const reveals = document.querySelectorAll('section[data-aos]');
        for (let i = 0; i < reveals.length; i++) {
          const windowHeight = window.innerHeight;
          const elementTop = reveals[i].getBoundingClientRect().top;
          const elementVisible = 80;
          if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('aos-animate');
          } else {
            reveals[i].classList.remove('aos-animate');
          }
        }
      }

      window.addEventListener('scroll', revealOnScroll);
      window.addEventListener('load', revealOnScroll);
// --- Dark Mode Toggle ---

const darkModeToggle = document.getElementById('darkModeToggle');
let mode = 'dark';
darkModeToggle.addEventListener('click', () => {
  if (mode === 'dark') {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
    darkModeToggle.textContent = '🌙';
    mode = 'light';
  } else {
    document.body.classList.remove('light-mode');
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
    mode = 'dark';
  }
});

// --- Moving Particle Star Effect ---
const canvas = document.getElementById('star-canvas');
const ctx = canvas.getContext('2d');
let stars = [];
let w = window.innerWidth;
let h = window.innerHeight;
canvas.width = w;
canvas.height = h;

function randomStar() {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.5 + 0.5,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5,
    alpha: Math.random() * 0.5 + 0.5
  };
}

function createStars(num) {
  stars = [];
  for(let i=0; i<num; i++) {
    stars.push(randomStar());
  }
}

function drawStars() {
  ctx.clearRect(0, 0, w, h);
  for(let star of stars) {
    ctx.save();
    ctx.globalAlpha = star.alpha;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI*2);
  ctx.fillStyle = document.body.classList.contains('dark-mode') ? '#fff' : (document.body.classList.contains('light-mode') ? '#222' : '#38bdf8');
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.restore();
    star.x += star.dx;
    star.y += star.dy;
    if(star.x < 0 || star.x > w) star.dx *= -1;
    if(star.y < 0 || star.y > h) star.dy *= -1;
  }
}

function animateStars() {
  drawStars();
  requestAnimationFrame(animateStars);
}

createStars(120);
animateStars();

window.addEventListener('resize', () => {
  w = window.innerWidth;
  h = window.innerHeight;
  canvas.width = w;
  canvas.height = h;
  createStars(120);
});

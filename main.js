onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };
// 🎆 Tạo hiệu ứng pháo hoa 2 bên
function createFirework(side) {
  const container = document.querySelector(`.fireworks.${side}`);
  const firework = document.createElement("div");
  firework.classList.add("firework");

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("span");
    const x = (Math.random() - 0.5) * 300;
    const y = (Math.random() - 0.5) * 300;
    particle.style.setProperty("--x", x);
    particle.style.setProperty("--y", y);
    particle.style.background = `hsl(${Math.random() * 360}, 100%, 60%)`;
    particle.style.position = "absolute";
    particle.style.left = "50%";
    particle.style.top = "50%";
    particle.style.width = "4px";
    particle.style.height = "4px";
    particle.style.borderRadius = "50%";
    particle.style.animation = `fireworks-particles 1s ease-out forwards`;
    firework.appendChild(particle);
  }

  container.appendChild(firework);
  setTimeout(() => firework.remove(), 1200);
}
// 🎆 PHÁO HOA hai bên – sử dụng canvas
function startFireworks(canvasId) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext("2d");
  let w, h;
  function resize() {
    w = canvas.width = window.innerWidth / 2;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const colors = ["#fff", "#ffcc00", "#00ffff", "#ff66ff", "#ff4444", "#66ff99"];
  const particles = [];

  function createFirework() {
    const x = Math.random() * w;
    const y = h;
    for (let i = 0; i < 40; i++) {
      particles.push({
        x,
        y,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 5 + 2,
        radius: 2,
        life: 100,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }

  function update() {
    ctx.clearRect(0, 0, w, h);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      p.speed *= 0.98;
      p.life -= 1;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.fill();
    }
    requestAnimationFrame(update);
  }

  setInterval(createFirework, 800); // tạo pháo hoa mỗi 0.8s
  update();
}

startFireworks("fireworks-left");
startFireworks("fireworks-right");

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      loader.style.transition = "opacity .8s";
      setTimeout(() => {
        loader.style.display = "none";
      }, 800);
    }, 2500);
  }

  initNeuralCanvas();
  initRevealObserver();
});

function initNeuralCanvas() {
  const canvas = document.getElementById("neural");
  if (!canvas) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  let width = 0;
  let height = 0;
  let nodes = [];
  const count = 60;
  const colors = ["#00e5ff", "#c4b5fd", "#ff4d6d"];

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  function createNode() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2 + 1,
      pulse: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    nodes.forEach((node) => {
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;
      node.pulse += 0.02;
    });

    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 140) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,229,255,${(1 - distance / 140) * 0.3})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    nodes.forEach((node) => {
      const pulse = 0.6 + 0.4 * Math.sin(node.pulse);
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r * pulse, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.shadowBlur = 12;
      ctx.shadowColor = node.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    window.requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  nodes = Array.from({ length: count }, createNode);
  draw();
}

function initRevealObserver() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) {
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("in");
      entry.target.querySelectorAll(".s-fill").forEach((bar) => {
        setTimeout(() => bar.classList.add("lit"), 250);
      });
    });
  }, { threshold: 0.1 });

  revealItems.forEach((item) => observer.observe(item));
}

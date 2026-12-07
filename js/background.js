/* Purple and Gold Particle Network */

(function () {
    "use strict";

    const canvas = document.getElementById("particle-network");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width, height;
    let particles = [];

    const connectionDistance = 150;
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const colors = [
        "168, 85, 247",
        "111, 66, 193",
        "212, 175, 55",
        "244, 208, 111"
    ];

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
        if (reducedMotion.matches) draw();
    }

    function createParticles() {
        particles = [];

        const count = Math.min(
            130,
            Math.max(35, Math.floor(width * height / 12000))
        );

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.65,
                vy: (Math.random() - 0.5) * 0.65,
                radius: Math.random() * 2 + 1.5,
                color: colors[Math.floor(
                    Math.random() * colors.length
                )]
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p, i) => {

            if (!reducedMotion.matches) {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) {
                    p.vx *= -1;
                    p.x = Math.max(0, Math.min(width, p.x));
                }

                if (p.y < 0 || p.y > height) {
                    p.vy *= -1;
                    p.y = Math.max(0, Math.min(height, p.y));
                }
            }

            for (let j = i + 1; j < particles.length; j++) {
                const other = particles[j];

                const distance = Math.hypot(
                    p.x - other.x,
                    p.y - other.y
                );

                if (distance < connectionDistance) {
                    const opacity =
                        (1 - distance / connectionDistance) * 0.65;

                    ctx.beginPath();

                    ctx.strokeStyle =
                        `rgba(${p.color}, ${opacity})`;

                    ctx.lineWidth = 1.2;

                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(other.x, other.y);
                    ctx.stroke();
                }
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(${p.color}, 0.95)`;
            ctx.shadowColor = `rgb(${p.color})`;
            ctx.shadowBlur = 10;

            ctx.fill();
            ctx.shadowBlur = 0;
        });
    }

    function animate() {
        if (!document.hidden) draw();
        requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resize);

    resize();
    animate();

})();


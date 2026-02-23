'use client';

import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

interface CloudBlob {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  driftVx: number;
  driftVy: number;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  speed: number;
  opacity: number;
  color: string;
}

export function StarryNightBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let clouds: CloudBlob[] = [];

    function generateStars(count: number, w: number, h: number): Star[] {
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 0.5 + Math.random(),
        opacity: 0.3 + Math.random() * 0.7,
      }));
    }

    function generateClouds(w: number, h: number): CloudBlob[] {
      return Array.from({ length: 6 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 200 + Math.random() * 350,
        opacity: 0.06 + Math.random() * 0.06,
        driftVx: (Math.random() - 0.5) * 0.08,
        driftVy: (Math.random() - 0.5) * 0.03,
      }));
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = generateStars(300, canvas.width, canvas.height);
      clouds = generateClouds(canvas.width, canvas.height);
    };

    function spawnMeteor(): Meteor {
      const w = canvas!.width;
      const angle = Math.PI * 0.1 + Math.random() * Math.PI * 0.8;
      const color = Math.random() > 0.5 ? '#ffd700' : '#c0c0c0';
      const speed = 6 + Math.random() * 8;

      return {
        x: Math.random() * w * 1.2 - w * 0.1,
        y: -20 - Math.random() * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 60 + Math.random() * 100,
        speed,
        opacity: 1,
        color,
      };
    }

    function spawnClickMeteor(cx: number, cy: number): Meteor {
      const angle = Math.random() * Math.PI * 2;
      const color = Math.random() > 0.5 ? '#ffd700' : '#c0c0c0';
      const speed = 7 + Math.random() * 7;

      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 50 + Math.random() * 80,
        speed,
        opacity: 1,
        color,
      };
    }

    // --- Draw layers ---

    function drawClouds() {
      for (const c of clouds) {
        c.x += c.driftVx;
        c.y += c.driftVy;

        const w = canvas!.width;
        const h = canvas!.height;
        if (c.x < -c.radius) c.x = w + c.radius;
        if (c.x > w + c.radius) c.x = -c.radius;
        if (c.y < -c.radius) c.y = h + c.radius;
        if (c.y > h + c.radius) c.y = -c.radius;

        const grad = ctx!.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.radius);
        grad.addColorStop(0, `rgba(30, 41, 59, ${c.opacity})`);
        grad.addColorStop(0.5, `rgba(30, 41, 59, ${c.opacity * 0.5})`);
        grad.addColorStop(1, 'rgba(30, 41, 59, 0)');

        ctx!.beginPath();
        ctx!.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
        ctx!.fillStyle = grad;
        ctx!.fill();
      }
    }

    function drawStars() {
      const t = Date.now() * 0.001;
      for (const star of stars) {
        ctx!.beginPath();
        ctx!.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(200, 215, 255, ${star.opacity * (0.6 + 0.4 * Math.sin(t + star.x))})`;
        ctx!.fill();
      }
    }

    function hexOpacity(opacity: number): string {
      return Math.round(Math.min(1, Math.max(0, opacity)) * 255)
        .toString(16)
        .padStart(2, '0');
    }

    function drawMeteors() {
      for (const m of meteors) {
        const dirX = m.vx / m.speed;
        const dirY = m.vy / m.speed;
        const tailX = m.x - dirX * m.length;
        const tailY = m.y - dirY * m.length;

        // Tail: gradient from transparent to bright color
        const grad = ctx!.createLinearGradient(tailX, tailY, m.x, m.y);
        grad.addColorStop(0, m.color + '00');
        grad.addColorStop(0.4, m.color + hexOpacity(m.opacity * 0.15));
        grad.addColorStop(0.75, m.color + hexOpacity(m.opacity * 0.6));
        grad.addColorStop(1, m.color + hexOpacity(m.opacity));

        ctx!.save();
        ctx!.beginPath();
        ctx!.moveTo(tailX, tailY);
        ctx!.lineTo(m.x, m.y);
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = 2.5;
        ctx!.lineCap = 'round';
        ctx!.shadowColor = m.color;
        ctx!.shadowBlur = 12;
        ctx!.stroke();
        ctx!.restore();

        // Head: intense white core with large colored halo
        ctx!.save();
        ctx!.beginPath();
        ctx!.arc(m.x, m.y, 3, 0, Math.PI * 2);
        ctx!.fillStyle = '#ffffff' + hexOpacity(m.opacity);
        ctx!.shadowColor = m.color;
        ctx!.shadowBlur = 30;
        ctx!.fill();
        // Double-paint for extra glow intensity
        ctx!.fill();
        ctx!.restore();
      }
    }

    function updateMeteors() {
      for (const m of meteors) {
        m.x += m.vx;
        m.y += m.vy;
        m.opacity -= 0.005;
      }
      const w = canvas!.width;
      const h = canvas!.height;
      meteors = meteors.filter(
        (m) =>
          m.opacity > 0 &&
          m.x > -300 &&
          m.x < w + 300 &&
          m.y > -300 &&
          m.y < h + 300
      );
    }

    // --- Loop ---

    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      drawClouds();
      drawStars();
      updateMeteors();
      drawMeteors();
      animationId = requestAnimationFrame(animate);
    }

    resize();
    animate();

    const passiveInterval = setInterval(() => {
      meteors.push(spawnMeteor());
    }, 2000 + Math.random() * 2000);

    const handleClick = (e: MouseEvent) => {
      meteors.push(spawnClickMeteor(e.clientX, e.clientY));
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousedown', handleClick);

    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(passiveInterval);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousedown', handleClick);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 -z-10" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/20 via-[#0B1026]/60 to-[#050714]" />
    </>
  );
}

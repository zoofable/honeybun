(function () {
  function initHoneybunFlight() {
    const layer = document.querySelector('.bee-flight-layer');
    const bee = document.querySelector('.bee-flight');
    const trailSvg = document.querySelector('.bee-flight-trail');
    const trail = trailSvg && trailSvg.querySelector('path');
    if (!layer || !bee || !trail) return;

    // Always run the flying-bee animation, even when the browser requests reduced motion.

    function fly() {
      const width = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
      const height = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
      const mobile = width <= 650;
      const startX = mobile ? -48 : -64;
      const endX = width + (mobile ? 48 : 64);
      const startY = Math.round(height * (mobile ? 0.20 : 0.17 + Math.random() * 0.06));
      const endY = Math.round(height * (mobile ? 0.32 + Math.random() * 0.08 : 0.29 + Math.random() * 0.10));
      // A loose, wavy flight path: two broad loops with a smaller playful wobble.
      const waveHeight = Math.min(92, Math.max(42, height * (mobile ? 0.075 : 0.09)));
      const phase = Math.random() * 0.45;
      const point = function (t) {
        const baseY = startY + (endY - startY) * t;
        const bigSwoop = Math.sin(Math.PI * 4 * t + phase) * waveHeight;
        const littleWobble = Math.sin(Math.PI * 6 * t + phase * 1.4) * waveHeight * 0.22;
        return {
          x: startX + (endX - startX) * t,
          y: baseY + bigSwoop + littleWobble
        };
      };
      trailSvg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
      const trailPoints = [];
      for (let i = 0; i <= 120; i++) {
        const p = point(i / 120);
        trailPoints.push((i === 0 ? 'M ' : 'L ') + p.x.toFixed(1) + ' ' + p.y.toFixed(1));
      }
      trail.setAttribute('d', trailPoints.join(' '));
      layer.classList.add('is-flying');
      bee.style.opacity = '1';
      trail.style.opacity = '0';

      if (typeof bee.animate !== 'function' || typeof trail.animate !== 'function') {
        // Compatibility fallback for browsers without the Web Animations API.
        bee.style.transition = 'transform 4.6s linear, opacity .35s ease';
        const p0 = point(0), p1 = point(0.5), p2 = point(1);
        bee.style.transform = 'translate(' + p0.x + 'px,' + p0.y + 'px) translate(-50%,-50%)';
        requestAnimationFrame(function () {
          bee.style.transform = 'translate(' + p1.x + 'px,' + p1.y + 'px) translate(-50%,-50%)';
          trail.style.opacity = '.75';
          window.setTimeout(function () {
            bee.style.transform = 'translate(' + p2.x + 'px,' + p2.y + 'px) translate(-50%,-50%)';
          }, 2200);
        });
        window.setTimeout(function () { layer.classList.remove('is-flying'); bee.style.opacity = '0'; trail.style.opacity = '0'; }, 5000);
        return;
      }

      const frames = [];
      for (let i = 0; i <= 96; i++) {
        const t = i / 96;
        const p = point(t);
        const next = point(Math.min(1, t + 0.01));
        const angle = Math.atan2(next.y - p.y, next.x - p.x) * 180 / Math.PI;
        const fade = t < 0.07 ? t / 0.07 : (t > 0.93 ? (1 - t) / 0.07 : 1);
        frames.push({
          transform: 'translate(' + p.x + 'px,' + p.y + 'px) translate(-50%,-50%) rotate(' + angle + 'deg)',
          opacity: Math.max(0, Math.min(1, fade)),
          offset: t
        });
      }
      bee.animate(frames, { duration: 4800, easing: 'linear', fill: 'forwards' });
      trail.animate([{ opacity: 0 }, { opacity: 0.72, offset: 0.12 }, { opacity: 0.72, offset: 0.88 }, { opacity: 0 }], { duration: 4800, easing: 'ease-in-out', fill: 'forwards' });
      window.setTimeout(function () {
        layer.classList.remove('is-flying');
        bee.style.opacity = '0';
        trail.style.opacity = '0';
      }, 4950);
    }

    // Make sure the transparent PNG has loaded before starting the flight.
    if (bee.complete && bee.naturalWidth > 0) {
      window.setTimeout(fly, 350);
    } else {
      bee.addEventListener('load', function () { window.setTimeout(fly, 350); }, { once: true });
      bee.addEventListener('error', function () { console.warn('Honeybun bee image could not be loaded:', bee.src); }, { once: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHoneybunFlight, { once: true });
  } else {
    initHoneybunFlight();
  }
})();

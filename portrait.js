// The photo stays sharp at rest. During the transition, sampled bright pixels
// reconstruct its silhouette and then spread out according to scroll position.
(() => {
  const img = document.getElementById('portrait');
  const dust = document.getElementById('dust');
  const stage = document.getElementById('home');
  const ctx = dust.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!ctx) return;
  const clamp = n => Math.min(1, Math.max(0, n));
  const ease = n => n * n * (3 - 2 * n);
  const started = performance.now();
  let width, height, left, top, side, last, frame, groups = [];
  function sample() {
    const buffer = document.createElement('canvas');
    const n = buffer.width = buffer.height = width < 700 ? 246 : 378;
    const pixels = buffer.getContext('2d', {willReadFrequently: true});
    pixels.drawImage(img, 0, 0, n, n);
    groups = [[], [], [], []];
    let data;
    try {
      data = pixels.getImageData(0, 0, n, n).data;
    } catch {
      // Some browsers restrict pixel reads for double-clicked local files.
      // The portrait still fades, with a less detailed particle field.
    }
    let seed = 27;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let row = 0; row < n; row++) {
      for (let col = 0; col < n; col++) {
        const x = col / n, y = row / n;
        const light = data ? data[(row*n+col)*4] : 100 * Math.max(0,1-Math.hypot(x-.5,y-.43)*2);
        if (light < 19 || random() > (light / 285 + .11)) continue;
        const group = Math.min(3, Math.floor(light / 57));
        groups[group].push(
          left + x * side, top + y * side,
          (random() - .5) * width * 1.17 + (x-.5) * width * .5,
          (random() - .46) * height * 1.1,
          .6 + 1.3 * random(), random() * .38 + .76
        );
      }
    }
  }
  function resize() {
    const area = stage.getBoundingClientRect(), box = img.getBoundingClientRect();
    width = area.width;
    height = area.height;
    side = box.width;
    top = box.top - area.top;
    left = box.left - area.left;
    const scale = Math.min(1.5, devicePixelRatio || 1);
    dust.width = Math.round(width * scale);
    dust.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if (!reduced.matches && img.naturalWidth) sample();
    last = undefined;
    schedule();
  }
  function paint(now) {
    frame = null;
    const entering = document.body.classList.contains('opening') && !reduced.matches;
    const intro = entering ? 1 - ease(clamp((now - started - 810)/1250)) : 0;
    const scroll = clamp(-stage.getBoundingClientRect().top / height);
    const amount = reduced.matches ? 0 : Math.max(intro, ease(clamp(scroll * 1.84)));
    if (intro > 0) schedule();
    if (last === amount) return;
    last = amount;
    ctx.clearRect(0, 0, width, height);
    img.style.opacity = 1 - ease(clamp(amount * 3.7));
    if (!amount || amount >= 1) return;
    const opacity = Math.min(1, amount * 6) * Math.min(1,(1-amount)*5);
    const radius = Math.max(.83, Math.min(1.3, side / 680));
    for (let k = 0; k < groups.length; k++) {
      ctx.fillStyle = ['#a6aec3','#c5cadd','#eff3ff','#fff'][k];
      ctx.globalAlpha = opacity * (.45 + .18 * k);
      const values = groups[k];
      for (let i = 0; i < values.length; i += 6) {
        const t = amount * values[i + 5];
        const x = values[i] + values[i+2] * t;
        const y = values[i+1] + values[i+3] * t + (entering ? 0 : height * .23 * t);
        const size = values[i+4] * radius;
        ctx.fillRect(x, y, size, size);
      }
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  if (img.complete) resize();
  else img.addEventListener('load', resize, {once: true});
  reduced.addEventListener('change', resize);
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', schedule, {passive:true});
})();

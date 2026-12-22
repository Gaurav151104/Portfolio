// A small, self-contained canvas game. Ball and paddle use board coordinates,
// so the physics stay consistent across mouse, touch and keyboard input.
(() => {
  const $ = selector => document.querySelector(selector);
  const canvas = $('#board'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  const compact = matchMedia('(max-width: 620px) and (orientation: portrait)');
  const W = canvas.width;
  let H = canvas.height = compact.matches ? 720 : 510;
  const paddle = {x: W/2, y: H-39, width: 185, height: 13};
  const ball = {r: 9, x: W/2, y: 0, vx: 0, vy: 0};
  const keys = new Set();
  const font = {
    H: ['10001','10001','10001','11111','10001','10001','10001'],
    E: ['11111','10000','10000','11110','10000','10000','11111'],
    L: ['10000','10000','10000','10000','10000','10000','11111'],
    O: ['01110','10001','10001','10001','10001','10001','01110'],
    W: ['10001','10001','10001','10101','10101','11011','10001'],
    R: ['11110','10001','10001','11110','10100','10010','10001'],
    D: ['11110','10001','10001','10001','10001','10001','11110']
  };
  const tiles = [], sparks = [];
  let cell = compact.matches ? 26 : 21, edge = cell - 3;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let state, lives, score, last, animation, previousTap = 0;
  function build() {
    tiles.length = 0;
    ['HELLO','WORLD'].forEach((word, line) => {
      const left = (W - (word.length*6.5 - 1.5)*cell + 3)/2;
      [...word].forEach((letter, i) => {
        font[letter].forEach((row, y) => {
          [...row].forEach((bit,x) => {
            if (bit === '1') tiles.push({
              x: left + (i*6.5+x)*cell, y: (H > 510 ? 68 : 47)+(line*8.5+y)*cell
            });
          });
        });
      });
    });
  }
  function scoreBoard() {
    $('#score').textContent = score;
    $('#lives').setAttribute('aria-label', lives + ' remaining');
    document.querySelectorAll('#lives i').forEach((el,i) => el.classList.toggle('lost', i >= lives));
  }
  function change(next) {
    state = next;
    const labels = {
      ready: ['Start game', 'Press space or tap the board to play'],
      playing: ['Pause', 'Move the paddle to keep the ball in play'],
      paused: ['Resume', 'Game paused'],
      missed: ['Launch ball', 'Ball lost. ' + lives + (lives === 1 ? ' life left' : ' lives left')],
      won: ['Play again', 'You cleared the board!'],
      lost: ['Try again', 'Game over. You scored ' + score + ' points.']
    };
    [$('#launch').textContent, $('#game-state').textContent] = labels[next];
    cancelAnimationFrame(animation);
    if (next === 'playing') {
      last = performance.now();
      animation = requestAnimationFrame(tick);
    } else keys.clear();
    draw();
  }
  function reset() {
    build();
    sparks.length = 0;
    lives = 3;
    score = 0;
    paddle.x = W/2;
    dock();
    scoreBoard();
    change('ready');
  }
  function dock() {
    ball.x = paddle.x;
    ball.y = paddle.y - ball.r - 2;
    ball.vx = 160;
    ball.vy = -335;
  }
  function toggle() {
    if (state === 'playing') return change('paused');
    if (state === 'won' || state === 'lost') reset();
    change('playing');
  }
  function move(x) {
    paddle.x = Math.max(paddle.width/2, Math.min(W-paddle.width/2, x));
    if (state === 'ready' || state === 'missed') dock();
    if (state !== 'playing') draw();
  }
  function draw() {
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle = '#f6f6ff';
    for (const tile of tiles) ctx.fillRect(tile.x,tile.y, edge,edge);
    ctx.fillStyle = '#ff5c44';
    ctx.beginPath();
    ctx.roundRect(paddle.x-paddle.width/2, paddle.y, paddle.width, paddle.height, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);
    ctx.fill();
    for (const p of sparks) {
      ctx.globalAlpha = Math.max(0,p.time*3);
      ctx.fillRect(p.x,p.y,4,4);
    }
    ctx.globalAlpha = 1;
    if (['paused','lost','won'].includes(state)) {
      ctx.fillStyle = 'rgba(3,3,5,.8)';
      ctx.fillRect(0,0,W,H);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 64px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText({paused:'PAUSED', lost:'GAME OVER',won:'YOU WIN!'}[state],W/2,H/2+20);
    }
  }
  function impact(tile) {
    // Clear adjacent pixels too, so the last letters stay within reach.
    for (let i = tiles.length-1; i >= 0; i--) {
      const t = tiles[i];
      if (Math.hypot(tile.x-t.x,tile.y-t.y) > cell*1.51) continue;
      tiles.splice(i,1);
      score += 10;
      if (!reduced.matches) for (let j = 0; j < 5; j++) {
        sparks.push({x: t.x+edge/2,y: t.y+edge/2, vx: Math.random()*180-90,vy: Math.random()*210-120,time:.32});
      }
    }
    scoreBoard();
    if (!tiles.length) change('won');
  }
  function step(dt) {
    const dir = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'));
    if (dir) move(paddle.x + dir*740*dt);
    for (let i = sparks.length-1; i >= 0; i--) {
      const p = sparks[i];
      p.time -= dt;
      p.x += p.vx*dt;
      p.y += p.vy*dt;
      p.vy += 490*dt;
      if (p.time <= 0) sparks.splice(i,1);
    }
    const r = ball.r, prevX = ball.x, prevY = ball.y;
    ball.x += ball.vx*dt;
    ball.y += ball.vy*dt;
    if (ball.x < r || ball.x > W-r) {
      ball.x = Math.min(W-r, Math.max(r, ball.x));
      ball.vx *= -1;
    }
    if (ball.y < r) { ball.y = r; ball.vy = Math.abs(ball.vy); }
    const offset = (ball.x-paddle.x)/(paddle.width/2+r);
    if (ball.vy > 0 && prevY+r <= paddle.y && ball.y+r >= paddle.y && Math.abs(offset) <= 1) {
      const speed = Math.min(545, Math.hypot(ball.vx,ball.vy)+6);
      const angle = offset*1.14;
      ball.y = paddle.y-r;
      ball.vx = speed*Math.sin(angle);
      ball.vy = -speed*Math.cos(angle);
    }
    if (ball.y > H + r) {
      lives--;
      scoreBoard();
      dock();
      return change(lives ? 'missed' : 'lost');
    }
    for (const t of tiles) {
      const dx = ball.x - Math.max(t.x, Math.min(t.x+edge,ball.x));
      const dy = ball.y - Math.max(t.y, Math.min(t.y+edge,ball.y));
      if (dx*dx + dy*dy > r*r) continue;
      if (Math.abs(dx) > Math.abs(dy)) ball.vx *= -1;
      else ball.vy *= -1;
      ball.x = prevX;
      ball.y = prevY;
      impact(t);
      break;
    }
  }
  function tick(now) {
    let dt = Math.min(.05, (now-last)/1000);
    last = now;
    while (dt > 0 && state === 'playing') {
      const slice = Math.min(dt, 1/120);
      step(slice);
      dt -= slice;
    }
    draw();
    if (state === 'playing') animation = requestAnimationFrame(tick);
  }
  function pointer(ev) {
    const rect = canvas.getBoundingClientRect();
    move((ev.clientX-rect.left)*W/rect.width);
  }
  canvas.addEventListener('pointermove', ev => {
    if (ev.pointerType !== 'mouse' || state !== 'paused') pointer(ev);
  });
  canvas.addEventListener('pointerdown', ev => {
    if (!ev.isPrimary || ev.button !== 0) return;
    canvas.focus({preventScroll:true});
    canvas.setPointerCapture(ev.pointerId);
    pointer(ev);
    if (state !== 'playing' && performance.now()-previousTap > 200) toggle();
    previousTap = performance.now();
  });
  $('#launch').onclick = () => {
    const bounds = canvas.getBoundingClientRect();
    if (bounds.top < 75 || bounds.bottom > innerHeight - 15) {
      canvas.scrollIntoView({block: 'center', behavior: 'instant'});
    }
    toggle();
    canvas.focus({preventScroll:true});
  };
  $('#reset').onclick = reset;
  window.addEventListener('keydown', e => {
    if (!['Space','ArrowRight','ArrowLeft'].includes(e.code) || e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.querySelector('dialog[open]') || document.body.classList.contains('menu-open')) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.bottom < rect.height * .55 || rect.top > innerHeight - rect.height * .55) return;
    if (e.target !== canvas && e.target !== document.body && e.target !== document.querySelector('a[href="#play"]')) return;
    if (e.code === 'Space' && e.repeat) { e.preventDefault(); return; }
    e.preventDefault();
    if (e.code === 'Space') {
      if (!e.repeat) toggle();
    } else if (state === 'playing') keys.add(e.code);
    else move(paddle.x + (e.code === 'ArrowRight' ? 1 : -1)*32);
  });
  window.addEventListener('keyup', e => keys.delete(e.code));
  const pause = () => { if (state === 'playing') change('paused'); };
  // Keep the remaining letters and the score when a phone rotates.
  compact.addEventListener('change', () => {
    pause();
    const newHeight = compact.matches ? 720 : 510;
    const newCell = compact.matches ? 26 : 21;
    const newEdge = newCell - 3;
    const factor = newCell / cell;
    for (const tile of tiles) {
      tile.x = W/2 + (tile.x + edge/2 - W/2) * factor - newEdge/2;
      tile.y = (tile.y - (H > 510 ? 68 : 47)) * factor + (newHeight > 510 ? 68 : 47);
    }
    ball.y = Math.min(newHeight - 50, ball.y * newHeight/H);
    H = canvas.height = newHeight;
    paddle.y = H - 39;
    cell = newCell;
    edge = newEdge;
    if (state === 'ready' || state === 'missed') dock();
    draw();
  });
  window.addEventListener('blur', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .55) pause();
  }, {threshold: [.55]}).observe(canvas);
  reset();
})();

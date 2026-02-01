/**
 * Point-and-click cat game — Jeu Luis
 * Click anywhere and the cat walks there. Built with PixiJS.
 */
import { Application, Container, Graphics, Assets, Sprite } from 'pixi.js';

async function init() {
  const app = new Application();
  await app.init({
    background: '#2d5a27',
    resizeTo: window,
    antialias: true,
  });

  const container = document.getElementById('game-container');
  if (!container) return;
  container.appendChild(app.canvas);

  const screenW = app.screen.width;
  const screenH = app.screen.height;

  // Try to load a cat image from /public; fallback to a simple drawn cat
  let cat;
  try {
    const texture = await Assets.load('/cat.png');
    cat = new Sprite(texture);
    cat.anchor.set(0.5);
    cat.scale.set(Math.min(120 / cat.width, 120 / cat.height));
  } catch {
    cat = makeSimpleCat();
  }

  cat.x = screenW / 2;
  cat.y = screenH / 2;
  app.stage.addChild(cat);

  let targetX = cat.x;
  let targetY = cat.y;
  const speed = 4;

  app.stage.eventMode = 'static';
  app.stage.hitArea = app.screen;
  app.stage.on('pointerdown', (e) => {
    const { x, y } = e.global;
    targetX = x;
    targetY = y;
  });

  app.ticker.add((ticker) => {
    const dt = ticker.deltaTime;
    const dx = targetX - cat.x;
    const dy = targetY - cat.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 2) {
      const move = Math.min(speed * dt, dist);
      cat.x += (dx / dist) * move;
      cat.y += (dy / dist) * move;
      if (dx < 0) cat.scale.x = -Math.abs(cat.scale.x);
      else cat.scale.x = Math.abs(cat.scale.x);
    }
  });
}

function makeSimpleCat() {
  const container = new Container();
  const g = new Graphics();

  // Body (rounded rect)
  g.roundRect(-25, -15, 50, 35, 12);
  g.fill(0xf4a460);

  // Head (circle)
  g.circle(0, -35, 22);
  g.fill(0xf4a460);

  // Ears (two triangles using poly)
  g.poly([-18, -52, -8, -38, 0, -48], true);
  g.fill(0xf4a460);
  g.poly([18, -52, 8, -38, 0, -48], true);
  g.fill(0xf4a460);

  // Eyes
  g.circle(-8, -40, 4);
  g.circle(8, -40, 4);
  g.fill(0x2d1b0e);

  // Nose
  g.circle(0, -32, 3);
  g.fill(0xffb6c1);

  container.addChild(g);
  // Center the cat at its position (visual center is roughly y = -16)
  container.pivot.set(0, -16);
  return container;
}

init();

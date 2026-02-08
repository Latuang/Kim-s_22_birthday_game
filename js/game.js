(function () {
  const avatar = document.getElementById('avatar');
  const oceanBg = document.getElementById('oceanBg');

  const btnUp = document.getElementById('btnUp');
  const btnDown = document.getElementById('btnDown');
  const btnLeft = document.getElementById('btnLeft');
  const btnRight = document.getElementById('btnRight');

  const MOVE_SPEED = 6;
  const AVATAR_WIDTH = 100;
  const AVATAR_HEIGHT = 80;
  const MARGIN = 20;

  const BACKGROUNDS = {
    1: 'ponyo_gif1.webp',
    2: 'ponyo_gif2.webp',
    3: 'ponyo_gif3.gif',
    4: 'ponyo_gif4.gif',
    5: 'ponyo_gif5.gif',
  };

  const level = parseInt(document.body.dataset.level || '1', 10);

  let avatarX = 0;
  let avatarY = 0;
  let avatarFacingRight = true;
  let keys = { up: false, down: false, left: false, right: false };
  let minX, maxX, minY, maxY;

  function updateBounds() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    minX = MARGIN;
    maxX = w - AVATAR_WIDTH - MARGIN;
    minY = MARGIN;
    maxY = h - AVATAR_HEIGHT - MARGIN;
  }

  function setBackground(lvl) {
    const file = BACKGROUNDS[lvl];
    oceanBg.style.backgroundImage = file ? `url('${file}')` : 'none';
  }

  function updateAvatarPosition() {
    avatarX = Math.max(minX, Math.min(maxX, avatarX));
    avatarY = Math.max(minY, Math.min(maxY, avatarY));
    avatar.style.left = avatarX + 'px';
    avatar.style.top = avatarY + 'px';
    avatar.style.transform = `scaleX(${avatarFacingRight ? 1 : -1})`;
  }

  function moveAvatar(dx, dy) {
    avatarX += dx;
    avatarY += dy;
    if (dx > 0) avatarFacingRight = true;
    if (dx < 0) avatarFacingRight = false;
    updateAvatarPosition();
  }

  function gameLoop() {
    if (document.body.classList.contains('birthday-popup-open')) return;
    if (keys.up) moveAvatar(0, -MOVE_SPEED);
    if (keys.down) moveAvatar(0, MOVE_SPEED);
    if (keys.left) moveAvatar(-MOVE_SPEED, 0);
    if (keys.right) moveAvatar(MOVE_SPEED, 0);
  }

  function bindKeys() {
    const keyMap = {
      ArrowUp: 'up',
      ArrowDown: 'down',
      ArrowLeft: 'left',
      ArrowRight: 'right',
      KeyW: 'up',
      KeyS: 'down',
      KeyA: 'left',
      KeyD: 'right',
    };

    document.addEventListener('keydown', function (e) {
      if (document.body.classList.contains('birthday-popup-open')) return;
      const key = keyMap[e.code];
      if (key) {
        e.preventDefault();
        keys[key] = true;
      }
    });

    document.addEventListener('keyup', function (e) {
      if (document.body.classList.contains('birthday-popup-open')) return;
      const key = keyMap[e.code];
      if (key) keys[key] = false;
    });
  }

  function bindButton(btn, key) {
    const activate = function () { keys[key] = true; };
    const deactivate = function () { keys[key] = false; };
    btn.addEventListener('mousedown', activate);
    btn.addEventListener('mouseup', deactivate);
    btn.addEventListener('mouseleave', deactivate);
    btn.addEventListener('touchstart', function (e) { e.preventDefault(); activate(); });
    btn.addEventListener('touchend', function (e) { e.preventDefault(); deactivate(); });
  }

  updateBounds();
  setBackground(level);
  avatarX = minX + 50;
  avatarY = (minY + maxY) / 2 - AVATAR_HEIGHT / 2;
  updateAvatarPosition();

  bindKeys();
  bindButton(btnUp, 'up');
  bindButton(btnDown, 'down');
  bindButton(btnLeft, 'left');
  bindButton(btnRight, 'right');

  window.addEventListener('resize', function () {
    updateBounds();
    updateAvatarPosition();
  });

  setInterval(gameLoop, 16);
})();

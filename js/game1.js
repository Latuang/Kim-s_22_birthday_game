(function () {
  var avatar = document.getElementById('avatar');
  var eggs = document.querySelectorAll('.fish-egg');
  var collectSound = new Audio('collect_sound.mp3');
  collectSound.volume = 0.55;
  var AVATAR_WIDTH = 100;
  var AVATAR_HEIGHT = 80;
  var EGG_SIZE = 76;
  var MARGIN = 60;

  if (!avatar || !eggs.length) return;

  var positions = [
    { left: '15%', top: '20%' },
    { left: '35%', top: '15%' },
    { left: '55%', top: '25%' },
    { left: '75%', top: '18%' },
    { left: '25%', top: '70%' },
    { left: '65%', top: '75%' }
  ];

  eggs.forEach(function (egg, i) {
    var pos = positions[i] || { left: '50%', top: '50%' };
    egg.style.left = pos.left;
    egg.style.top = pos.top;
  });

  function rectsOverlap(r1, r2) {
    return !(r1.right < r2.left || r1.left > r2.right ||
             r1.bottom < r2.top || r1.top > r2.bottom);
  }

  function checkCollisions() {
    var avatarRect = avatar.getBoundingClientRect();
    eggs.forEach(function (egg) {
      if (egg.classList.contains('collected')) return;
      var eggRect = egg.getBoundingClientRect();
      if (rectsOverlap(avatarRect, eggRect)) {
        egg.classList.add('collected');
        collectSound.currentTime = 1;
        collectSound.play().catch(function () {});
      }
    });
  }

  setInterval(checkCollisions, 100);
})();

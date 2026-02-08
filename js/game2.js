(function () {
  var bubbleDog = document.getElementById('bubbleDog');
  var avatar = document.getElementById('avatar');
  if (!bubbleDog || !avatar) return;

  var positions = [
    { left: '18%', top: '25%' },
    { left: '45%', top: '35%' },
    { left: '72%', top: '22%' },
    { left: '28%', top: '65%' },
    { left: '60%', top: '70%' },
    { left: '85%', top: '55%' }
  ];

  var idx = Math.floor(Math.random() * positions.length);
  var pos = positions[idx] || { left: '50%', top: '50%' };
  bubbleDog.style.left = pos.left;
  bubbleDog.style.top = pos.top;

  function rectsOverlap(r1, r2) {
    return !(r1.right < r2.left || r1.left > r2.right ||
             r1.bottom < r2.top || r1.top > r2.bottom);
  }

  function checkCollision() {
    if (bubbleDog.classList.contains('collected')) return;
    var avatarRect = avatar.getBoundingClientRect();
    var bubbleRect = bubbleDog.getBoundingClientRect();
    if (rectsOverlap(avatarRect, bubbleRect)) {
      bubbleDog.classList.add('collected');
    }
  }

  setInterval(checkCollision, 100);
})();

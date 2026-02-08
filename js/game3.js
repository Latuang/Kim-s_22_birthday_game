(function () {
  var avatar = document.getElementById('avatar');
  var sushiItems = document.querySelectorAll('.sushi-item');
  var cageOverlay = document.getElementById('cageOverlay');
  var openCageOverlay = document.getElementById('openCageOverlay');
  var collectSound = new Audio('collect_sound.mp3');
  collectSound.volume = 0.55;
  var openSound = new Audio('open_sound.mp3');
  var allCollected = false;

  if (!avatar || !sushiItems.length) return;

  var positions = [
    { left: '12%', top: '22%' },
    { left: '48%', top: '35%' },
    { left: '72%', top: '28%' },
    { left: '18%', top: '62%' },
    { left: '58%', top: '68%' },
    { left: '82%', top: '55%' }
  ];

  sushiItems.forEach(function (item, i) {
    var pos = positions[i] || { left: '50%', top: '50%' };
    item.style.left = pos.left;
    item.style.top = pos.top;
    var type = item.dataset.type || 'sushi1';
    var img = type === 'sushi1' ? 'Sushi1.png' : (type === 'sushi2' ? 'sushi2.png' : 'sushi3.png');
    item.style.backgroundImage = "url('" + img + "')";
  });

  function rectsOverlap(r1, r2) {
    return !(r1.right < r2.left || r1.left > r2.right ||
             r1.bottom < r2.top || r1.top > r2.bottom);
  }

  function checkCollisions() {
    if (allCollected) return;
    var avatarRect = avatar.getBoundingClientRect();
    var collected = 0;
    sushiItems.forEach(function (item) {
      if (item.classList.contains('collected')) {
        collected++;
        return;
      }
      var itemRect = item.getBoundingClientRect();
      if (rectsOverlap(avatarRect, itemRect)) {
        item.classList.add('collected');
        collectSound.currentTime = 1;
        collectSound.play().catch(function () {});
        collected++;
      }
    });
    if (collected >= 6 && !allCollected) {
      allCollected = true;
      var dogCage = document.getElementById('dogCage');
      if (cageOverlay) cageOverlay.classList.add('hidden');
      if (openCageOverlay) {
        openCageOverlay.classList.add('visible');
        openSound.currentTime = 0;
        openSound.play().catch(function () {});
      }
      if (dogCage) dogCage.classList.add('freed');
      setTimeout(function () {
        window.location.href = 'game4.html';
      }, 7000);
    }
  }

  setInterval(checkCollisions, 100);
})();

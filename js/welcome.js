(function () {
  const welcomeText = document.getElementById('welcomeText');
  const glowAura = document.getElementById('glowAura');
  const container = document.querySelector('.welcome-container');

  if (!welcomeText || !glowAura) return;

  const ponyoSong = new Audio('ponyo_song.mp3');
  ponyoSong.volume = 0.65;

  // Add pulsing class on hover for aesthetic pink aura
  container.addEventListener('mouseenter', function () {
    glowAura.classList.add('pulsing');
  });

  container.addEventListener('mouseleave', function () {
    glowAura.classList.remove('pulsing');
  });

  // Start music flow and navigate to game page on click
  container.addEventListener('click', function () {
    sessionStorage.setItem('playPonyoSong', 'true');
    sessionStorage.setItem('ponyoMusicShouldPlay', 'true');
    sessionStorage.removeItem('ponyoMusicTime');
    ponyoSong.play().catch(function () {});
    setTimeout(function () {
      window.location.href = 'story.html';
    }, 100);
  });
})();

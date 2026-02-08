(function () {
  var ponyoAudio = null;
  var SESSION_KEY = 'ponyoMusicShouldPlay';
  var TIME_KEY = 'ponyoMusicTime';

  function saveTime() {
    if (ponyoAudio && !ponyoAudio.paused) {
      try {
        sessionStorage.setItem(TIME_KEY, String(ponyoAudio.currentTime));
      } catch (e) {}
    }
    sessionStorage.setItem(SESSION_KEY, 'true');
  }

  function startMusic() {
    if (ponyoAudio) return;
    ponyoAudio = new Audio('ponyo_song.mp3');
    var savedVol = parseFloat(sessionStorage.getItem('ponyoVolume') || '0.65');
    ponyoAudio.volume = savedVol;
    ponyoAudio.loop = true;

    var savedTime = parseFloat(sessionStorage.getItem(TIME_KEY) || '0');
    if (savedTime > 0) {
      ponyoAudio.currentTime = savedTime;
    }

    ponyoAudio.play().catch(function () {});
    sessionStorage.setItem(SESSION_KEY, 'true');

    window.addEventListener('pagehide', saveTime);
    window.addEventListener('beforeunload', saveTime);

    setTimeout(function () {
      if (window.createVolumeControl) {
        window.createVolumeControl(ponyoAudio);
      }
    }, 0);
  }

  function shouldPlay() {
    return sessionStorage.getItem(SESSION_KEY) === 'true' ||
           sessionStorage.getItem('playPonyoSong') === 'true';
  }

  if (shouldPlay()) {
    sessionStorage.removeItem('playPonyoSong');
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startMusic);
    } else {
      startMusic();
    }
  }

  window.startPonyoMusic = startMusic;
})();

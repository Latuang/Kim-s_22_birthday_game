(function () {
  function createVolumeControl(audio) {
    if (!audio) return;

    var container = document.createElement('div');
    container.className = 'volume-control';
    container.innerHTML = '<button class="volume-btn" aria-label="Volume">🔊</button>' +
      '<input type="range" class="volume-slider" min="0" max="1" step="0.05" value="' + (audio.volume || 0.65) + '">';

    var btn = container.querySelector('.volume-btn');
    var slider = container.querySelector('.volume-slider');

    slider.addEventListener('input', function () {
      var vol = parseFloat(slider.value);
      audio.volume = vol;
      sessionStorage.setItem('ponyoVolume', String(vol));
      btn.textContent = vol === 0 ? '🔇' : vol < 0.5 ? '🔉' : '🔊';
    });

    btn.addEventListener('click', function () {
      if (audio.volume > 0) {
        sessionStorage.setItem('ponyoVolumeLast', String(audio.volume));
        audio.volume = 0;
        slider.value = 0;
        btn.textContent = '🔇';
      } else {
        var last = parseFloat(sessionStorage.getItem('ponyoVolumeLast') || '0.65');
        audio.volume = last;
        slider.value = last;
        sessionStorage.setItem('ponyoVolume', String(last));
        btn.textContent = last < 0.5 ? '🔉' : '🔊';
      }
    });

    document.body.appendChild(container);
  }

  window.createVolumeControl = createVolumeControl;
})();

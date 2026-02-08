(function () {
  var portalLink = document.getElementById('navNext') || document.querySelector('.nav-portal');
  var popup = document.getElementById('birthdayPopup');
  var avatar = document.getElementById('avatar');
  var input1 = document.getElementById('wish1');
  var input2 = document.getElementById('wish2');
  var input3 = document.getElementById('wish3');
  var finishBtn = document.getElementById('birthdayFinish');

  if (!portalLink || !popup) return;

  function showPopup() {
    if (popup.classList.contains('visible')) return;
    popup.classList.add('visible');
    document.body.classList.add('birthday-popup-open');
  }

  function checkAllFilled() {
    var v1 = (input1 && input1.value.trim()) || '';
    var v2 = (input2 && input2.value.trim()) || '';
    var v3 = (input3 && input3.value.trim()) || '';
    return v1.length > 0 && v2.length > 0 && v3.length > 0;
  }

  function updateFinishButton() {
    if (finishBtn) {
      if (checkAllFilled()) {
        finishBtn.classList.add('visible');
      } else {
        finishBtn.classList.remove('visible');
      }
    }
  }

  function rectsOverlap(r1, r2) {
    return !(r1.right < r2.left || r1.left > r2.right ||
             r1.bottom < r2.top || r1.top > r2.bottom);
  }

  function checkPortalHover() {
    if (popup.classList.contains('visible')) return;
    if (!avatar || !portalLink) return;
    var avatarRect = avatar.getBoundingClientRect();
    var portalRect = portalLink.getBoundingClientRect();
    if (rectsOverlap(avatarRect, portalRect)) {
      showPopup();
    }
  }

  setInterval(checkPortalHover, 150);

  portalLink.addEventListener('click', function (e) {
    e.preventDefault();
    showPopup();
  });

  [input1, input2, input3].forEach(function (inp) {
    if (inp) inp.addEventListener('input', updateFinishButton);
  });

  if (finishBtn) {
    finishBtn.addEventListener('click', function () {
      var w1 = (input1 && input1.value.trim()) || '';
      var w2 = (input2 && input2.value.trim()) || '';
      var w3 = (input3 && input3.value.trim()) || '';
      var data = {
        wish1: w1,
        wish2: w2,
        wish3: w3,
        timestamp: new Date().toISOString()
      };

      try {
        localStorage.setItem('birthdayWishes', JSON.stringify(data));
      } catch (err) {}

      var text = 'Birthday Wishes\n' +
        '================\n\n' +
        '1. ' + w1 + '\n' +
        '2. ' + w2 + '\n' +
        '3. ' + w3 + '\n\n' +
        'Saved: ' + new Date().toLocaleString();
      var blob = new Blob([text], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'birthday_wishes.txt';
      a.click();
      URL.revokeObjectURL(url);

      window.location.href = 'game5.html';
    });
  }
})();

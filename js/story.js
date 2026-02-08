(function () {
  var storyText = document.getElementById('storyText');
  var beginBtn = document.getElementById('beginBtn');

  var fullText = "The ocean world has taken over, waves flood the land, magic hums through every corner, and the rules of the world have quietly shifted. Somewhere beyond the rising tides is a message from your lover, but you can't reach it yet, first, you must rescue a dear friend trapped by the chaos of this new sea-soaked world. The journey begins now as a baby Ponyo fish";

  var chars = fullText.split('');
  var index = 0;
  var delay = 45;

  function typeNextChar() {
    if (index >= chars.length) {
      if (beginBtn) beginBtn.classList.add('ready');
      return;
    }
    var span = document.createElement('span');
    span.className = 'char';
    span.textContent = chars[index];
    storyText.appendChild(span);
    index++;
    setTimeout(typeNextChar, delay);
  }

  typeNextChar();
})();

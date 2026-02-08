(function () {
  const cardClosed = document.getElementById('cardClosed');
  const cardOpen = document.getElementById('cardOpen');
  const cardLeft = document.getElementById('cardLeft');
  const cardRight = document.getElementById('cardRight');
  const closeCardBtn = document.getElementById('closeCardBtn');

  if (!cardClosed || !cardOpen) return;

  cardClosed.addEventListener('click', function () {
    cardClosed.classList.add('hidden');

    setTimeout(() => {
      cardClosed.style.display = 'none';
      cardOpen.classList.add('visible', 'folded-open');
    }, 300);
  });

  closeCardBtn.addEventListener('click', function () {
    cardOpen.classList.remove('visible', 'folded-open');
    cardLeft.style.animation = 'none';
    cardRight.style.animation = 'none';
    cardLeft.style.transform = 'rotateY(-88deg)';
    cardRight.style.transform = 'rotateY(88deg)';
    setTimeout(() => {
      cardLeft.style.animation = '';
      cardRight.style.animation = '';
    }, 50);
    cardClosed.style.display = 'block';
    cardClosed.classList.remove('hidden');
  });
})();

(function () {
  'use strict';
  var still = document.querySelector('.still');
  var lamp = document.getElementById('lightToggle');
  lamp.addEventListener('click', function () {
    var on = still.classList.toggle('lit');
    lamp.setAttribute('aria-pressed', String(on));
    lamp.textContent = on ? '[ lower the lamp ]' : '[ raise the lamp ]';
  });
  var flick = document.getElementById('flickerText');
  var phrases = ['file open', 'file open', 'file open', 'someone else has opened this file'];
  setInterval(function () {
    if (Math.random() < 0.15) {
      flick.classList.add('flick');
      setTimeout(function () { flick.classList.remove('flick'); }, 140);
    }
  }, 6000);
  setTimeout(function () {
    flick.textContent = phrases[3];
    setTimeout(function () { flick.textContent = phrases[0]; }, 2500);
  }, 45000);
  var CODE = 'MIRROR';
  var form = document.getElementById('codeForm');
  var input = document.getElementById('codeInput');
  var msg = document.getElementById('codeMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (input.value.trim().toUpperCase() === CODE) {
      document.getElementById('lockedBox').hidden = true;
      document.getElementById('openBox').hidden = false;
    } else {
      msg.textContent = 'Code not accepted.';
    }
  });
})();

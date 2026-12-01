/* The Robot/Human switch on the contact form. Send is off until it is on Human. The form's hidden trap field starts filled
   ("robot") and the switch empties it, so a program that posts the form without flipping the switch is thrown out by Netlify. */
(function () {
  var sw = document.getElementById('humanSw');
  if (!sw) return;
  var form = sw.form || document.querySelector('form.cform'), send = form.querySelector('button[type="submit"]');
  var trap = form.querySelector('[name="company-website"], [name="bot-field"]'), note = document.getElementById('humanNote');
  function set(on) {
    sw.setAttribute('aria-checked', on ? 'true' : 'false'); sw.classList.add('used');
    send.disabled = !on;
    if (trap) trap.value = on ? '' : 'robot';
    note.textContent = on ? 'Thanks, human. You can send.' : 'Flip to Human to send.';
  }
  if (trap) trap.value = 'robot';
  sw.addEventListener('click', function () { set(sw.getAttribute('aria-checked') !== 'true'); });
})();

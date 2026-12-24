function addSection(before, id, title, html) {
  const s = document.createElement('section'); s.id = id;
  s.innerHTML = `<h2>${title}</h2>${html}`; $(before).before(s);
}
addSection('#memories', 'reasons', 'Tap each ornament: reasons I love you', '<div id="balls"></div><p id="reason" class="hand" aria-live="polite"></p><p id="count"></p>');
const found = new Set();
C.reasons.forEach((text, i) => {
  const b = document.createElement('button');
  b.textContent = '♥'; b.setAttribute('aria-label', 'Reason ' + (i + 1)); b.style.animationDelay = -i * .7 + 's';
  b.onclick = () => {
    const fresh = !found.has(i); found.add(i); b.classList.add('found');
    $('#reason').textContent = text;
    $('#count').textContent = found.size + ' of ' + C.reasons.length + ' found';
    if (fresh && found.size === C.reasons.length) celebrate(['♥', '✨']);
  };
  $('#balls').append(b);
});
addSection('#final', 'vouchers', 'Your love coupons', '<p>Tap one when you want to use it, then show me.</p><br><div id="coupons"></div>');
C.coupons.forEach(text => {
  const b = document.createElement('button'), note = document.createElement('small');
  b.textContent = text; note.textContent = 'Tap to redeem'; b.append(note);
  b.onclick = () => { b.classList.add('used'); note.textContent = 'Redeemed. Show this to me ❤️'; celebrate(['❤️']); };
  $('#coupons').append(b);
});
// A little burst of hearts wherever she taps the background
addEventListener('pointerdown', e => {
  if (calm || e.target.closest('button,dialog,#player')) return;
  const s = document.createElement('span'); s.textContent = '💖';
  s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--x:0px;--y:-80px`;
  s.className = 'pop'; $('#fx').append(s);
  s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
  setTimeout(() => s.remove(), 1800);
});

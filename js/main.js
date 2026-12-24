const C = window.CONTENT, $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-t]').forEach(e => e.textContent = C[e.dataset.t]);

function particle(char, cls = '') {
  const s = document.createElement('span');
  s.textContent = char; s.className = cls;
  s.style.left = Math.random() * 98 + 'vw';
  s.style.animationDuration = 8 + Math.random() * 10 + 's';
  s.style.animationDelay = -Math.random() * 10 + 's';
  $('#fx').append(s); return s;
}
if (!calm) {
  for (let i = 0; i < (innerWidth < 600 ? 22 : 45); i++) particle('❄');
  for (let i = 0; i < 6; i++) particle('♥', 'up');
}
function celebrate(chars = ['♥', '✨', '🎉', '❤️']) {
  if (calm) return;
  for (let i = 0; i < 36; i++) {
    const s = particle(chars[i % chars.length], 'pop');
    s.style.left = ''; s.style.animationDuration = s.style.animationDelay = '';
    s.style.setProperty('--x', (Math.random() - .5) * 90 + 'vw');
    s.style.setProperty('--y', (Math.random() - .5) * 90 + 'vh');
    setTimeout(() => s.remove(), 1900);
  }
}
$('#open').onclick = () => {
  document.body.classList.remove('closed');
  $('#player').hidden = false;
  $('#letter').scrollIntoView();
};
$('#hug').onclick = () => {
  $('#closing').textContent = C.closing; $('#closing').hidden = false;
  celebrate(['🤗', '❤️', '♥']);
};

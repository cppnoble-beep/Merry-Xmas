$('#box').onclick = () => {
  const box = $('#box'); if (box.classList.contains('open')) return;
  box.classList.add('open'); box.disabled = true;
  $('#surprise').hidden = false; celebrate();
  const src = C.surpriseMedia; if (!src) return;
  const el = document.createElement(/\.(mp4|webm)$/i.test(src) ? 'video' : 'img');
  el.controls = true; el.playsInline = true; el.alt = 'Your surprise'; el.onerror = () => el.remove();
  el.src = src; $('#media').append(el);
};

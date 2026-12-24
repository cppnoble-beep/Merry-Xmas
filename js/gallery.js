const placeholder = n => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#f6c1cc"/><text x="200" y="260" font-size="90" text-anchor="middle" fill="#b3203a">♥</text><text x="200" y="330" font-size="26" text-anchor="middle" fill="#4a0d1f">Photo ${n}</text></svg>`);
let current = 0;
const shots = C.memories.map((m, i) => {
  const b = document.createElement('button'), img = new Image(), cap = document.createElement('span'), date = document.createElement('small');
  img.loading = 'lazy'; img.alt = m.caption || 'Memory ' + (i + 1);
  const types = ['jpeg', 'png', 'webp', 'JPG'];
  img.onerror = () => {
    const ext = types.shift();
    if (ext) img.src = m.src.replace(/\.[^./]+$/, '.' + ext);
    else { img.onerror = null; img.src = placeholder(i + 1); }
  };
  img.src = m.src; cap.textContent = m.caption || ''; date.textContent = m.date || '';
  b.append(img, cap, date); b.onclick = () => { show(i); $('#light').showModal(); };
  $('#grid').append(b); return { img, m };
});
function show(i) {
  current = (i + shots.length) % shots.length;
  const { img, m } = shots[current];
  img.loading = 'eager';
  $('#light img').src = img.src; $('#light img').alt = img.alt;
  $('#light p').textContent = [m.caption, m.date].filter(Boolean).join(', ');
}
$('#light').onclick = e => {
  const d = e.target.dataset.d;
  if (d === '0' || e.target === $('#light')) $('#light').close(); else if (d) show(current + +d);
};
$('#light').onkeydown = e => { if (e.key === 'ArrowLeft') show(current - 1); if (e.key === 'ArrowRight') show(current + 1); };
let startX = 0;
$('#light').ontouchstart = e => startX = e.touches[0].clientX;
$('#light').ontouchend = e => { const dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1)); };

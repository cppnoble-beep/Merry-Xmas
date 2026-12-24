$('.to').textContent = 'For ' + C.recipient;
$('#env').onclick = () => {
  const env = $('#env'); env.disabled = true; env.classList.add('open');
  setTimeout(() => {
    env.hidden = true; $('#paper').hidden = false;
    $('#dear').textContent = 'Dear ' + C.recipient + ',';
    const text = [...C.letter]; let i = 0;
    const done = () => { clearInterval(t); $('#typed').textContent = C.letter; $('#sign').textContent = C.signature; $('#skip').hidden = true; };
    const t = setInterval(() => { $('#typed').textContent += text[i++] ?? ''; if (i >= text.length) done(); }, 35);
    $('#skip').onclick = done;
    if (calm) done();
  }, calm ? 0 : 900);
};

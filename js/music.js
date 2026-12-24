// Plays your MP3. If it is missing, plays a built-in Jingle Bells (public domain).
const audio = new Audio(C.song.file); audio.loop = true; audio.preload = 'auto';
let fallback = false, playing = false, muted = false, ctx, gain, timer;
audio.onerror = () => { fallback = true; $('#song').textContent = 'Jingle Bells'; $('#artist').textContent = 'Temporary while our-song.mp3 is missing'; if (playing) synth(); };
$('#song').textContent = C.song.title; $('#artist').textContent = C.song.artist;
function synth() {
  clearInterval(timer);
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); gain = ctx.createGain(); gain.connect(ctx.destination); }
  ctx.resume(); gain.gain.value = muted ? 0 : 1;
  const notes = 'EEEeEEEeEGCDEeeeFFFFFEEEEDDEDeGe'.replace(/e/g, '-'), hz = { C: 523, D: 587, E: 659, F: 698, G: 784 };
  let i = 0;
  timer = setInterval(() => {
    const f = hz[notes[i++ % notes.length]]; if (!f) return;
    const o = ctx.createOscillator(), v = ctx.createGain();
    o.frequency.value = f; v.gain.setValueAtTime(.15, ctx.currentTime); v.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .5);
    o.connect(v).connect(gain); o.start(); o.stop(ctx.currentTime + .5);
  }, 260);
}
function setPlaying(on) {
  playing = on; $('#play').textContent = on ? 'Pause' : 'Play'; $('#disc').classList.toggle('on', on);
  if (!on) { audio.pause(); clearInterval(timer); return; }
  if (fallback) synth(); else audio.play().catch(() => { if (!fallback) setPlaying(false); });
}
$('#play').onclick = () => setPlaying(!playing);
$('#mute').onclick = () => { muted = !muted; audio.muted = muted; if (gain) gain.gain.value = muted ? 0 : 1; $('#mute').textContent = muted ? 'Unmute' : 'Mute'; };

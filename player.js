const guide = document.querySelector('#install');
document.querySelector('#install-link').addEventListener('click', event => {
  event.preventDefault();
  guide.showModal();
});
if (location.hash === '#install') guide.showModal();
guide.addEventListener('click', event => {
  if (event.target !== guide) return;
  const r = guide.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) guide.close();
});

const audio = document.querySelector('#audio');
const button = document.querySelector('#listen');
const seek = document.querySelector('#seek');
const clock = document.querySelector('#clock');
const stops = document.querySelectorAll('#tint stop');

function showPosition() {
  const duration = audio.duration || 32;
  const time = Math.min(duration, audio.currentTime);
  const position = time / duration;
  seek.max = duration;
  seek.value = time;
  seek.setAttribute('aria-valuetext', Math.floor(time) + ' seconds of 32');
  clock.textContent = '0:' + String(Math.floor(time)).padStart(2, '0') + ' / 0:32';
  stops.forEach(stop => stop.setAttribute('offset', position));
}

function showState() {
  button.setAttribute('aria-label', (audio.paused ? 'Play' : 'Pause') + ' Candy Claws');
  button.querySelector('path').setAttribute('d', audio.paused ? 'M6 3l15 9L6 21z' : 'M5 4h5v16H5zm9 0h5v16h-5z');
}

button.addEventListener('click', async () => {
  if (!audio.paused) return audio.pause();
  try {
    await audio.play();
  } catch (error) {
    if (error.name !== 'AbortError') clock.textContent = 'Playback failed';
  }
});
audio.addEventListener('play', showState);
audio.addEventListener('pause', showState);
audio.addEventListener('timeupdate', showPosition);
audio.addEventListener('loadedmetadata', showPosition);
seek.addEventListener('input', () => {
  audio.currentTime = Number(seek.value);
  showPosition();
});
showPosition();

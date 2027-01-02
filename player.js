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
const seek = document.querySelector('#seek');
const clock = document.querySelector('#clock');
const stops = document.querySelectorAll('#tint stop');
const wave = document.querySelector('.wave');
const statusMessage = document.querySelector('#player-error');
const openDemo = document.querySelector('#open-demo');
let current;

const buttons = demos.map(demo => {
  const button = document.querySelector('#demo-pad').content.firstElementChild.cloneNode(true);
  button.querySelector('.demo-title').textContent = demo.title;
  button.querySelector('.tempo').textContent = demo.bpm + ' BPM';
  button.addEventListener('click', async () => {
    if (demo === current && !audio.paused) return audio.pause();
    statusMessage.textContent = '';
    if (demo !== current || audio.error) select(demo);
    try {
      await audio.play();
    } catch (error) {
      if (current === demo && error.name !== 'AbortError') {
        statusMessage.textContent = 'Could not play ' + demo.title + '. Press play to retry.';
      }
    }
  });
  document.querySelector('#tracks').append(button);
  return button;
});

function select(demo) {
  audio.pause();
  current = demo;
  audio.src = demo.slug + '.mp3';
  const button = buttons[demos.indexOf(demo)];
  wave.style.color = getComputedStyle(button).getPropertyValue('--accent');
  wave.querySelector('path').setAttribute('d', demo.peaks.map((h, i) =>
    'M' + (i*4) + ' ' + (24-h/2) + 'h2.5v' + h + 'h-2.5Z'
  ).join(''));
  seek.max = demo.duration;
  seek.setAttribute('aria-label', 'Seek ' + demo.title);
  openDemo.href = 'play.html?v=040-accents#demo=' + demo.slug;
  openDemo.setAttribute('aria-label', 'Open in rack, ' + demo.title);
  showState();
  showPosition();
}

function showState() {
  buttons.forEach((button, index) => {
    const demo = demos[index];
    const playing = demo === current && !audio.paused;
    if (demo === current) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
    button.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + demo.title + ', ' + demo.bpm + ' BPM');
    button.querySelector('path').setAttribute('d', playing ? 'M5 4h5v16H5zm9 0h5v16h-5z' : 'M6 3l15 9L6 21z');
  });
}

function minutes(seconds) {
  return Math.floor(seconds/60) + ':' + String(Math.floor(seconds%60)).padStart(2, '0');
}

function showPosition() {
  const duration = current.duration;
  const time = audio.ended ? duration : Math.min(duration, audio.currentTime);
  seek.value = time;
  seek.setAttribute('aria-valuetext', Math.floor(time) + ' seconds of ' + duration);
  clock.textContent = minutes(time) + ' / ' + minutes(duration);
  stops.forEach(stop => stop.setAttribute('offset', time/duration));
}

audio.addEventListener('play', showState);
audio.addEventListener('pause', showState);
audio.addEventListener('timeupdate', showPosition);
audio.addEventListener('ended', showPosition);
seek.addEventListener('input', () => {
  audio.currentTime = Number(seek.value);
  showPosition();
});
window.addEventListener('pagehide', () => audio.pause());
select(demos[0]);

const movie = document.querySelector('#movie');
const video = movie.querySelector('video');
document.querySelector('#watch').addEventListener('click', event => {
  event.preventDefault();
  audio.pause();
  movie.showModal();
  video.currentTime = 0;
  video.play().catch(() => { /* Keep native controls available if autoplay is blocked. */ });
});
movie.addEventListener('close', () => video.pause());
window.addEventListener('pagehide', () => video.pause());

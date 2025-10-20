const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume-slider');
const muteBtn = document.getElementById('mute');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const songCards = document.querySelectorAll('.card');
const searchInput = document.getElementById('search');
const songImage = document.getElementById('song-image');

let isPlaying = false;

function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.innerHTML = '<i class="fas fa-pause"></i>';
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.innerHTML = '<i class="fas fa-play"></i>';
}

playBtn.addEventListener('click', () => {
  isPlaying ? pauseSong() : playSong();
});

// Progress Bar Update
audio.addEventListener('timeupdate', (e) => {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // Format time
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  currentTimeEl.textContent = formatTime(currentTime);
  if (duration) durationEl.textContent = formatTime(duration);
});

// Click to Seek
progressContainer.addEventListener('click', (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

// Volume
volumeSlider.addEventListener('input', (e) => {
  audio.volume = e.target.value;
});

muteBtn.addEventListener('click', () => {
  audio.muted = !audio.muted;
  muteBtn.innerHTML = audio.muted
    ? '<i class="fas fa-volume-mute"></i>'
    : '<i class="fas fa-volume-up"></i>';
});

// Update player info
songCards.forEach(card => {
  card.addEventListener('click', () => {
    // Get song details from data attributes
    const title = card.getAttribute('data-title');
    const artist = card.getAttribute('data-artist');
    const src = card.getAttribute('data-src');
    const image = card.getAttribute('data-image');

    // Update player info
    titleEl.textContent = title;
    artistEl.textContent = artist;
    songImage.src = image;

    // Update audio source
    audio.src = src;

    // Add these lines
    audio.load();  // Reload the new source
    audio.play();  // Start playing immediately

    // Immediately change play button icon to "pause"
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
  });
});




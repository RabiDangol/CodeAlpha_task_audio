const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const songList = document.getElementById("song-list");

let currentSongIndex = 0;

const songs = [
  {
    title: "Sample Song 1",
    artist: "Artist 1",
    src: "https://audio.com/nareshthakur/audio/maahi-slowedandreverb-raaz-axonnaru",
  },
  {
    title: "Sample Song 2",
    artist: "Artist 2",
    src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
  },
  {
    title: "Sample Song 3",
    artist: "Artist 3",
    src: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
  },
];

function loadSong(song) {
  songTitle.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

function playSong() {
  audio.play();
  playBtn.textContent = "Pause";
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = "Play";
}

function nextSong() {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(songs[currentSongIndex]);
  playSong();
}

function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(songs[currentSongIndex]);
  playSong();
}

function updateProgress() {
  const { duration, currentTime } = audio;
  if (duration) {
    const progressPercent = (currentTime / duration) * 100;
    progress.value = progressPercent;
    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
  }
}

function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function setVolume() {
  audio.volume = volume.value;
}

function createPlaylist() {
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    li.addEventListener("click", () => {
      currentSongIndex = index;
      loadSong(song);
      playSong();
    });
    songList.appendChild(li);
  });
}

// Event listeners
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);
audio.addEventListener("timeupdate", updateProgress);
progress.addEventListener("click", setProgress);
volume.addEventListener("input", setVolume);
audio.addEventListener("ended", nextSong); // Autoplay next song

// Initialize
loadSong(songs[currentSongIndex]);
createPlaylist();

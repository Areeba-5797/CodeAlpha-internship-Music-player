// Songs ka playlist (10 songs)
const songs = [
    {
        name: "Tere Sang Yara",
        artist: "Atif Aslam",
        src: "media/Tere sang Yara.mp3",
        img: "Images/img7.webp"
    },
    {
        name: "Go",
        artist: "NEFFEX",
        src: "media/Go-NEFFEX.mp3",
        img: "Images/neffex.jpg"
    },
    {
        name: "Tum Hi Ho",
        artist: "Arijit Singh",
        src: "media/Tum hi ho.mp3",
        img: "Images/img2.jpg"
    },
    {
        name: "Aye Zindagi",
        artist: "Arijit Singh",
        src: "media/kyseria.mp3",
        img: "Images/img2.jpg"
    },
    {
        name: "Raabta",
        artist: "Arijit Singh",
        src: "media/raabta.mp3",
        img: "Images/img2.jpg"
    },
    {
        name: "Believer",
        artist: "Imagine Dragons",
        src: "media/believer.mp3",
        img: "Images/imagine dragon.jpg"
    },
    {
        name: "On My Way",
        artist: "Alan Walker",
        src: "media/On My Way.mp3",
        img: "Images/img5.jpg"
    },
    {
        name: "Coke Studio - Afreen Afreen",
        artist: "Rahat Fateh Ali Khan & Momina Mustehsan",
        src: "media/song1.mp3",
        img: "Images/img6.jpg"
    },
    {
        name: "Bol Kaffara",
        artist: "Sehar Gul Khan",
        src: "media/Bol kaffara.mp3",
        img: "Images/sehar.jpg"
    },
    {
        name: "Tajdar-e-Haram",
        artist: "Atif Aslam (Coke Studio)",
        src: "media/Taaj daare Haram.mp3",
        img: "Images/img8.jpg"
    }
];

// Select elements
const musicName = document.querySelector(".music-name");
const artistName = document.querySelector(".artist-name");
const musicImg = document.querySelector("img");
const audio = document.querySelector("audio");
const playBtn = document.querySelector(".fa-play");
const prevBtn = document.querySelector(".fa-backward");
const nextBtn = document.querySelector(".fa-forward");
const progress = document.querySelector("input[type=range]");

let songIndex = 0;
let isPlaying = false;

// Load song
function loadSong(index) {
    musicName.textContent = songs[index].name;
    artistName.textContent = songs[index].artist;
    musicImg.src = songs[index].img;
    audio.src = songs[index].src;
}

// Play song
function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.classList.replace("fa-play", "fa-pause");
}

// Pause song
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.classList.replace("fa-pause", "fa-play");
}

// Next song
function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songIndex);
    playSong();
}

// Prev song
function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    playSong();
}

// Update progress bar
audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
});

// Seek song
progress.addEventListener("input", () => {
    audio.currentTime = (progress.value * audio.duration) / 100;
});

// Event listeners
playBtn.parentElement.addEventListener("click", () => {
    isPlaying ? pauseSong() : playSong();
});

nextBtn.parentElement.addEventListener("click", nextSong);
prevBtn.parentElement.addEventListener("click", prevSong);

// Auto play next song when one ends
audio.addEventListener("ended", nextSong);

// Start with first song
loadSong(songIndex);
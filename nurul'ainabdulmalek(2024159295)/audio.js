let playlist = ["justmyimagination.mp3"];
let index = 0;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

const seek = document.getElementById("seek-bar");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");

audio.src = playlist[index];

function format(sec){
    let m = Math.floor(sec/60);
    let s = Math.floor(sec%60);
    return `${m}:${s.toString().padStart(2,"0")}`;
}

// Play / Pause
playBtn.addEventListener("click", () => {
    if(audio.paused){
        audio.play();
        playBtn.textContent = "❚❚";
    } else {
        audio.pause();
        playBtn.textContent = "►";
    }
});

// Update seek bar
audio.addEventListener("timeupdate", () => {
    if(audio.duration){
        seek.value = (audio.currentTime/audio.duration)*100;
        currentTimeEl.textContent = format(audio.currentTime);
        durationEl.textContent = format(audio.duration);
    }
});

// Seek
seek.addEventListener("input", () => {
    audio.currentTime = audio.duration*(seek.value/100);
});

// Next / Prev (single song, restart)
nextBtn.addEventListener("click", () => {
    audio.currentTime = 0;
    audio.play();
    playBtn.textContent = "❚❚";
});
prevBtn.addEventListener("click", () => {
    audio.currentTime = 0;
    audio.play();
    playBtn.textContent = "❚❚";
});

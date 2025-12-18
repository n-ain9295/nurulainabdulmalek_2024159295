let currentSlide = 0;

function pauseAllVideos() {
  document.querySelectorAll('.slide video').forEach(video => {
    video.pause();
    video.currentTime = 0;
  });
}

function showSlide(n) {
  const slides = document.querySelectorAll('.slide');

  if (n >= slides.length) {
    currentSlide = 0;
  } else if (n < 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide = n;
  }

  slides.forEach(slide => slide.classList.remove('active'));

  pauseAllVideos();

  slides[currentSlide].classList.add('active');

  const activeVideo = slides[currentSlide].querySelector('video');
  if (activeVideo) {
    activeVideo.play();
  }
}

function changeSlide(n) {
  showSlide(currentSlide + n);
}

// INIT
showSlide(currentSlide);

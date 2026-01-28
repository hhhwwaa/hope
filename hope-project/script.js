const video = document.getElementById("motionVideo");

function playVideo() {
  video.play();
}

function pauseVideo() {
  video.pause();
}

function replayVideo() {
  video.currentTime = 0;
  video.play();
}

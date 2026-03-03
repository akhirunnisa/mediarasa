function ExecuteScript(strId) {
  switch (strId) {
    case "6TjI8QgRKIY":
      Script1();
      break;
    case "6V1z8jRyqrJ":
      Script2();
      break;
  }
}

function Script1() {
  var audio = document.getElementById('bgSong');
  audio.src = "1.mp3";
  audio.load();
  audio.play();
  audio.volume = 0.2;
}

function Script2() {
  var audio = document.getElementById('bgSong');
  audio.src = "1.mp3";
  audio.load();
  audio.play();
  audio.volume = 0.2;
}


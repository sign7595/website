window.addEventListener("load", start);
let lives, points;
const istapSound = document.querySelector("#lyd_istap");
const regnSound = document.querySelector("#lyd_regndraabe");
const snefnugSound = document.querySelector("#lyd_snefnug");
const baggrundSound = document.querySelector("#lyd_baggrund");
const vundetSound = document.querySelector("#lyd_vundet");
const tabtSound = document.querySelector("#lyd_tabt");
function start() {
  console.log("start");
  hideAllScreens();
  document.querySelector("#start").classList.remove("hide");
  document.querySelector("#knap_start1").addEventListener("click", startGame);
  document.querySelector("#knap_info1").addEventListener("click", infoSite);
}

function startGame() {
  console.log("startGame");
  hideAllScreens();
  stopAllSound();

  baggrundSound.currentTime = 0;
  baggrundSound.play();

  document.querySelector("#game").classList.remove("hide");
  lives = 3;
  points = 0;
  let randomNumber = generateRandomNumber(4);
  console.log(randomNumber);
  updateUI();
  let newPos = "pos" + randomNumber;
  document.querySelector("#regn_container").classList.add(newPos);

  randomNumber = generateRandomNumber(4);
  newPos = "pos" + randomNumber;
  document.querySelector("#istap_container").classList.add(newPos);

  randomNumber = generateRandomNumber(4);
  newPos = "pos" + randomNumber;
  document.querySelector("#snefnug_container").classList.add(newPos);
  document.querySelector("#timeboard_sprite").classList.add("timeglas_timer");
  document.querySelector("#regn_container").classList.add("fall");
  document.querySelector("#regn_container").addEventListener("mousedown", clickregn);
  document.querySelector("#regn_container").addEventListener("animationiteration", restartregn);
  document.querySelector("#istap_container").classList.add("fall");
  document.querySelector("#istap_container").addEventListener("mousedown", clickistap);
  document.querySelector("#istap_container").addEventListener("animationiteration", restartistap);
  document.querySelector("#snefnug_container").classList.add("fall");
  document.querySelector("#snefnug_container").addEventListener("mousedown", clicksnefnug);
  document.querySelector("#snefnug_container").addEventListener("animationiteration", restartsnefnug);
  document.querySelector("#snefnug_container1").classList.add("fall1");
  document.querySelector("#snefnug_container1").addEventListener("mousedown", clicksnefnug1);
  document.querySelector("#snefnug_container1").addEventListener("animationiteration", restartsnefnug1);
  document.querySelector("#timeboard_sprite").classList.add("timeglas_timer");
  document.querySelector("#istap_container1").classList.add("fall1");
  document.querySelector("#istap_container1").addEventListener("mousedown", clickistap1);
  document.querySelector("#istap_container1").addEventListener("animationiteration", restartistap1);
  document.querySelector("#regn_container1").classList.add("fall1");
  document.querySelector("#regn_container1").addEventListener("mousedown", clickregn1);
  document.querySelector("#regn_container1").addEventListener("animationiteration", restartregn1);
  // Add eventListener to time
  document.querySelector("#timeboard_sprite").addEventListener("animationend", gameOver);
}

function infoSite() {
  console.log("infoSite");
  hideAllScreens();
  document.querySelector("#info").classList.remove("hide");
  document.querySelector("#knap_start2").addEventListener("click", startGame);
}

function restartAnimation() {
  console.log("start");

  document.querySelector("#regn_container").classList.remove("pause");
}

// let number = Math.floor(Math.random() * 4) + 1;

function hideAllScreens() {
  document.querySelector("#start").classList.add("hide");
  document.querySelector("#tabt").classList.add("hide");
  document.querySelector("#vundet").classList.add("hide");
  document.querySelector("#info").classList.add("hide");
  document.querySelector("#game").classList.add("hide");
}

function clickregn() {
  console.log("clickregn");

  document.querySelector("#regn_container").removeEventListener("mousedown", clickregn);

  document.querySelector("#regn_container").classList.add("pause");

  document.querySelector("#regn_sprite").classList.add("rotate");

  document.querySelector("#regn_container").addEventListener("animationend", restartregn);
  loseLife();
  updateUI();
  regnSound.currentTime = 0;
  regnSound.play();
}
function restartregn() {
  console.log("restartregn");

  document.querySelector("#regn_container").classList = "";
  document.querySelector("#regn_sprite").classList = "";

  document.querySelector("#regn_container").offsetHeight;

  let randomNumber = generateRandomNumber(4);
  let newPos = "pos" + randomNumber;
  document.querySelector("#regn_container").classList.add(newPos);

  document.querySelector("#regn_container").classList.add("fall");

  document.querySelector("#regn_container").addEventListener("mousedown", clickregn);
}
function clickregn1() {
  console.log("clickregn");

  document.querySelector("#regn_container1").removeEventListener("mousedown", clickregn1);

  document.querySelector("#regn_container1").classList.add("pause");

  document.querySelector("#regn_sprite1").classList.add("rotate");

  document.querySelector("#regn_container1").addEventListener("animationend", restartregn1);
  loseLife();
  updateUI();
  regnSound.currentTime = 0;
  regnSound.play();
}
function restartregn1() {
  console.log("restartregn");

  document.querySelector("#regn_container1").classList = "";
  document.querySelector("#regn_sprite1").classList = "";

  document.querySelector("#regn_container1").offsetHeight;

  let randomNumber = generateRandomNumber(4);
  let newPos = "pos" + randomNumber;
  document.querySelector("#regn_container1").classList.add(newPos);

  document.querySelector("#regn_container1").classList.add("fall1");

  document.querySelector("#regn_container1").addEventListener("mousedown", clickregn1);
}
function generateRandomNumber(max) {
  return Math.floor(Math.random() * max) + 1;
}

function clickistap() {
  console.log("clickistap");

  document.querySelector("#istap_container").removeEventListener("mousedown", clickistap);

  loseLife();

  updateUI();
  istapSound.currentTime = 0;
  istapSound.play();

  document.querySelector("#istap_container").classList.add("pause");

  document.querySelector("#istap_sprite").classList.add("rotate");

  document.querySelector("#istap_container").addEventListener("animationend", restartistap);
}
function restartistap() {
  console.log("restartistap");

  document.querySelector("#istap_container").classList = "";
  document.querySelector("#istap_sprite").classList = "";

  document.querySelector("#istap_container").offsetHeight;

  let randomNumber = generateRandomNumber(4);
  let newPos = "pos" + randomNumber;
  document.querySelector("#istap_container").classList.add(newPos);

  document.querySelector("#istap_container").classList.add("fall");

  document.querySelector("#istap_container").addEventListener("mousedown", clickistap);
}
function clickistap1() {
  console.log("clickistap");

  document.querySelector("#istap_container1").removeEventListener("mousedown", clickistap1);

  loseLife();

  updateUI();
  istapSound.currentTime = 0;
  istapSound.play();
  document.querySelector("#istap_container1").classList.add("pause");

  document.querySelector("#istap_sprite1").classList.add("rotate");

  document.querySelector("#istap_container1").addEventListener("animationend", restartistap1);
}
function restartistap1() {
  console.log("restartistap");

  document.querySelector("#istap_container1").classList = "";
  document.querySelector("#istap_sprite1").classList = "";

  document.querySelector("#istap_container1").offsetHeight;

  let randomNumber = generateRandomNumber(4);
  let newPos = "pos" + randomNumber;
  document.querySelector("#istap_container1").classList.add(newPos);

  document.querySelector("#istap_container1").classList.add("fall1");

  document.querySelector("#istap_container1").addEventListener("mousedown", clickistap1);
}
function clicksnefnug() {
  console.log("clicksnefnug");

  document.querySelector("#snefnug_container").removeEventListener("mousedown", clicksnefnug);

  addPoint();

  updateUI();
  snefnugSound.currentTime = 0;
  snefnugSound.play();
  document.querySelector("#snefnug_container").classList.add("pause");

  document.querySelector("#snefnug_sprite").classList.add("blink");

  document.querySelector("#snefnug_container").addEventListener("animationend", restartsnefnug);
}
function restartsnefnug() {
  console.log("restartsnefnug");

  document.querySelector("#snefnug_container").classList = "";
  document.querySelector("#snefnug_sprite").classList = "";

  document.querySelector("#snefnug_container").offsetHeight;

  let randomNumber = generateRandomNumber(4);
  let newPos = "pos" + randomNumber;
  document.querySelector("#snefnug_container").classList.add(newPos);

  document.querySelector("#snefnug_container").classList.add("fall");

  document.querySelector("#snefnug_container").addEventListener("mousedown", clicksnefnug);
}
function clicksnefnug1() {
  console.log("clicksnefnug");

  document.querySelector("#snefnug_container1").removeEventListener("mousedown", clicksnefnug1);

  addPoint();

  updateUI();
  snefnugSound.currentTime = 0;
  snefnugSound.play();
  document.querySelector("#snefnug_container1").classList.add("pause");

  document.querySelector("#snefnug_sprite1").classList.add("blink");

  document.querySelector("#snefnug_container1").addEventListener("animationend", restartsnefnug1);
}
function restartsnefnug1() {
  console.log("restartsnefnug1");

  document.querySelector("#snefnug_container1").classList = "";
  document.querySelector("#snefnug_sprite1").classList = "";

  document.querySelector("#snefnug_container1").offsetHeight;

  let randomNumber = generateRandomNumber(4);
  let newPos = "pos" + randomNumber;
  document.querySelector("#snefnug_container1").classList.add(newPos);

  document.querySelector("#snefnug_container1").classList.add("fall1");

  document.querySelector("#snefnug_container1").addEventListener("mousedown", clicksnefnug1);
}
function addPoint() {
  points = points + 1;
}
function loseLife() {
  lives = lives - 1;
  if (lives === 0) {
    gameOver();
  }
}
function updateUI() {
  document.querySelector("#score").textContent = points;

  // ********** Added in version 2 **********
  // Handle 3 hearts for lives
  if (lives === 3) {
    document.querySelector("#energy1").classList.remove("hide");
    document.querySelector("#energy2").classList.remove("hide");
    document.querySelector("#energy3").classList.remove("hide");
  }
  if (lives === 2) {
    document.querySelector("#energy3").classList.add("hide");
  }
  if (lives === 1) {
    document.querySelector("#energy2").classList.add("hide");
  }
  if (lives === 0) {
    document.querySelector("#energy1").classList.add("hide");
  }
}

function gameOver() {
  console.log("gameOver");
  hideAllScreens();
  stopAllSound();
  if (lives === 0) {
    loseGame();
  } else if (points > 15) {
    winGame();
  } else {
    loseGame();
  }
}

function loseGame() {
  console.log("loseGame");

  document.querySelector("#tabt").classList.remove("hide");
  document.querySelector("#knap_info3").addEventListener("click", infoSite);
  document.querySelector("#spil_igen2").addEventListener("click", startGame);

  tabtSound.currentTime = 0;
  tabtSound.play();
}
function winGame() {
  console.log("winGame");

  document.querySelector("#vundet").classList.remove("hide");
  document.querySelector("#knap_info2").addEventListener("click", infoSite);
  document.querySelector("#spil_igen1").addEventListener("click", startGame);
  vundetSound.currentTime = 0;
  vundetSound.play();
}
function stopAllSound() {
  baggrundSound.pause();
  istapSound.pause();
  regnSound.pause();
  snefnugSound.pause();
  tabtSound.pause();
  vundetSound.pause();
}

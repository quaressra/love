const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const menu = document.getElementById("menu");


startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  menu.classList.remove("hidden");
});

const polaroids = document.querySelectorAll(".polaroid");
const container = document.querySelector(".polaroid-container");

// Başlat yazısı
let startText = document.createElement("div");
startText.classList.add("start-text");
startText.textContent = "Başlamak için tekrar tıkla";
container.appendChild(startText);

// Polaroid tıklama
polaroids.forEach(polaroid => {
  polaroid.addEventListener("click", () => {
    polaroids.forEach(p => p.classList.remove("selected"));
    polaroid.classList.add("selected");
    container.classList.add("has-selection");
    startText.classList.add("visible");
  });

  polaroid.addEventListener("dblclick", () => {
    if(polaroid.classList.contains("selected")) {
      if(polaroid.textContent === "Flappy Love") {
        menu.classList.add("hidden");
        document.getElementById("flappy").classList.remove("hidden");
        startFlappy();
      } else {
        alert(`${polaroid.textContent} oyunu başlatılıyor!`);
      }
    }
  });
});

// Flappy Love
function startFlappy() {
  const canvas = document.getElementById("flappyCanvas");
  const ctx = canvas.getContext("2d");
  const birdImg = new Image();
birdImg.src = "images/flappybird.png";

const tpipeImg = new Image();
tpipeImg.src = "images/toppipe.png";

const bpipeImg = new Image();
bpipeImg.src = "images/bottompipe.png";


  let sparkles = [];
  let bird = { x: 50, y: 300, w: 34, h: 24, velocity: 0 };
  let gravity = 0.5;
  let jump = -8;
  let hearts = 0;
  let pipes = [];
  const pipeWidth = 50;
  const pipeGap = 150;
  let frame = 0;

  // Başlatma geri sayımı
  let countdown = 3;
  const countdownInterval = setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.font = "60px Arial";
    ctx.textAlign = "center";
    ctx.fillText(countdown > 0 ? countdown : "Başla!", canvas.width/2, canvas.height/2);

    countdown--;
    if(countdown < 0){
      clearInterval(countdownInterval);
      gameLoop();
    }
  }, 1000);

  // Kontroller
  window.addEventListener("keydown", e => { if(e.code === "Space") bird.velocity = jump; });
  window.addEventListener("click", e => { bird.velocity = jump; });

  function gameLoop() {
    frame++;
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (Math.random() < 0.12) {
  sparkles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1.5,
    alpha: 1
  });
}

for (let i = sparkles.length - 1; i >= 0; i--) {
  let s = sparkles[i];
  s.alpha -= 0.02;

  ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
  ctx.beginPath();
  ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
  ctx.fill();

  if (s.alpha <= 0) {
    sparkles.splice(i, 1);
  }
}


    // Kuş
    bird.velocity += gravity;
    bird.y += bird.velocity;
    ctx.drawImage(
  birdImg,
  bird.x,
  bird.y,
  bird.w,
  bird.h
);


    // Borular
    if(frame % 90 === 0){
      let topHeight = Math.floor(Math.random() * (canvas.height - pipeGap - 50)) + 20;
      pipes.push({ x: canvas.width, y: 0, w: pipeWidth, h: topHeight });
      pipes.push({ x: canvas.width, y: topHeight + pipeGap, w: pipeWidth, h: canvas.height - topHeight - pipeGap });
    }

    for(let i=0;i<pipes.length;i++){
      let p = pipes[i];
      p.x -= 2;
      if (i % 2 === 0) {
  // ÜST BORU
  ctx.drawImage(tpipeImg, p.x, p.y, p.w, p.h);
} else {
  // ALT BORU
  ctx.drawImage(bpipeImg, p.x, p.y, p.w, p.h);
}


      if(!p.scored && i%2===0 && p.x + p.w < bird.x){
        p.scored = true;
        hearts++;
        document.getElementById("flappyScore").textContent = `🖤 ${hearts}`;
        showPopup(hearts);
      }

      // Çarpma kontrolü
      if(bird.x < p.x + p.w && bird.x + bird.w > p.x && bird.y < p.y + p.h && bird.y + bird.h > p.y){
        endGame();
        return;
      }
    }

    if(bird.y + bird.h > canvas.height || bird.y < 0){
      endGame();
      return;
    }

    requestAnimationFrame(gameLoop);
  }

  function endGame() {
    alert(`Oyun bitti! Kalpler: ${hearts}`);
    location.reload();
  }

  // Pop-up mesaj ve fotoğraf
  function showPopup(score){
    // Fotoğraf
    let popup = document.createElement("img");
    popup.src = "foto1.jpg"; // burayı istediğin foto ile değiştirebilirsin
    popup.style.position = "absolute";
    popup.style.top = "100px";
    popup.style.left = Math.random()*(canvas.width-100) + "px";
    popup.style.width = "100px";
    popup.style.transition = "all 0.8s ease-out";
    document.body.appendChild(popup);
    setTimeout(()=>{ popup.remove(); }, 1000);

    // Mesaj
    let message = document.createElement("div");
    message.textContent = score < 5 ? "Daha iyisini yapabilirsin!" : "Harikasın 🖤";
    message.style.position = "absolute";
    message.style.top = "50px";
    message.style.left = "50%";
    message.style.transform = "translateX(-50%)";
    message.style.color = "white";
    message.style.fontSize = "24px";
    document.body.appendChild(message);
    setTimeout(()=>{ message.remove(); }, 1000);
  }
}





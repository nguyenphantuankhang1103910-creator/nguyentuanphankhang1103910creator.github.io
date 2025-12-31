<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<title>Happy New Year ❤️</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  height: 100vh;
  overflow: hidden;
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(-45deg, #ff5f6d, #ffc371, #ff9a9e, #fad0c4);
  background-size: 400% 400%;
  animation: gradient 12s ease infinite;
  color: #fff;
}

@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.center {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card {
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(8px);
  padding: 40px;
  border-radius: 25px;
  text-align: center;
  max-width: 420px;
  box-shadow: 0 0 40px rgba(0,0,0,0.3);
}

h1 {
  font-size: 38px;
  margin-bottom: 15px;
}

p {
  font-size: 20px;
  line-height: 1.6;
}

button {
  margin-top: 20px;
  padding: 12px 28px;
  border: none;
  border-radius: 30px;
  font-size: 18px;
  cursor: pointer;
  background: #ff3366;
  color: #fff;
  transition: 0.3s;
}
button:hover { transform: scale(1.1); }

.heart {
  position: absolute;
  font-size: 20px;
  animation: float 6s linear infinite;
}
@keyframes float {
  0% { transform: translateY(100vh) scale(0.8); opacity: 1; }
  100% { transform: translateY(-10vh) scale(1.5); opacity: 0; }
}

#countdown {
  font-size: 26px;
  margin-top: 15px;
}

.firework {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  animation: explode 1s linear forwards;
}
@keyframes explode {
  from { transform: scale(1); opacity: 1; }
  to { transform: scale(25); opacity: 0; }
}

.hidden { display: none; }
</style>
</head>

<body>

<!-- ===== INTRO ===== -->
<div class="center" id="intro">
  <div class="card">
    <h1>💌 Gửi người tớ thương</h1>
    <p>
      Tớ có một điều nhỏ<br>
      muốn dành riêng cho bà<br>
      trong khoảnh khắc đầu năm ✨
    </p>
    <button onclick="start()">Mở ra 💖</button>
  </div>
</div>

<!-- ===== MAIN ===== -->
<div class="center hidden" id="main">
  <div class="card">
    <h1 id="names"></h1>
    <p id="typing"></p>
    <div id="countdown"></div>
  </div>
</div>

<script>
/* ===== TÊN 2 NGƯỜI (CHỈ ĐỔI Ở ĐÂY) ===== */
const boy = "Kha Khang";
const girl = "Doan Thanh";

/* ===== HIỆN TÊN TRÊN TIÊU ĐỀ ===== */
document.getElementById("names").innerHTML =
`🎆 ${boy} ❤️ ${girl} 🎆`;

/* ===== START ===== */
function start() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("main").classList.remove("hidden");
  typeText();
  createHearts();
  countdown();
  fireworks();
}

/* ===== TYPING EFFECT ===== */
const text =
`Năm mới đến rồi ${girl},
Tớ là ${boy}.
Tớ không mong gì cao xa,
chỉ mong mỗi ngày
được quan tâm bà nhiều hơn,
được ở cạnh bà lâu hơn,
và được vẽ tình yêu này với bà lâu hơn ${girl}
đi qua thêm nhiều năm nữa ❤️`;

let i = 0;
function typeText() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeText, 45);
  }
}

/* ===== HEART FLOAT ===== */
function createHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }, 300);
}

/* ===== COUNTDOWN ===== */
function countdown() {
  const target = new Date("Jan 1, 2026 00:00:00").getTime();
  setInterval(() => {
    const now = new Date().getTime();
    const d = target - now;
    if (d <= 0) {
      document.getElementById("countdown").innerHTML =
      "💖 Chúc Vợ một năm thật hạnh phúc 💖";
      return;
    }
    const h = Math.floor(d / (1000 * 60 * 60));
    const m = Math.floor((d % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((d % (1000 * 60)) / 1000);
    document.getElementById("countdown").innerHTML =
      `⏳ ${h}h ${m}m ${s}s`;
  }, 1000);
}

/* ===== FIREWORK ===== */
function fireworks() {
  setInterval(() => {
    const f = document.createElement("div");
    f.className = "firework";
    f.style.left = Math.random() * 100 + "vw";
    f.style.top = Math.random() * 100 + "vh";
    f.style.background =
      `hsl(${Math.random()*360},100%,70%)`;
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 1000);
  }, 400);
}
</script>

</body>
</html>

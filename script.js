const sparklesEl = document.querySelector(".sparkles");
const chars = ["✨", "⭐", "🌸", "♡", "·"];

for (let i = 0; i < 5; i++) {
  const span = document.createElement("span");
  span.textContent = chars[i];
  sparklesEl.appendChild(span);
}

const mascot = document.getElementById("mascot");
const title = document.getElementById("title");
const message = document.getElementById("message");
const card = document.getElementById("card");
const btnYes = document.getElementById("btnYes");
const btnNo = document.getElementById("btnNo");
const celebration = document.getElementById("celebration");
const hint = document.getElementById("hint");

mascot.classList.add("sad");

const sorryLines = [
  "再给我一次机会嘛… (´；ω；`)",
  "我会乖乖的，真的！",
  "没有你我会很孤单的…",
  "最后一次嘛～求求你 ♡",
];

let noClicks = 0;

btnYes.addEventListener("click", () => {
  mascot.classList.remove("sad");
  mascot.classList.add("happy");
  card.classList.add("forgiven");
  title.textContent = "谢谢你原谅我！";
  message.innerHTML = "你是世界上最好的人！<br>我会好好珍惜你的～";
  celebration.hidden = false;
  hint.hidden = true;
  spawnHearts(12);
});

btnNo.addEventListener("click", () => {
  noClicks++;
  message.innerHTML = sorryLines[Math.min(noClicks - 1, sorryLines.length - 1)];

  const shrink = Math.max(0.55, 1 - noClicks * 0.08);
  btnNo.style.transform = `scale(${shrink})`;

  const offset = noClicks * 24;
  const angle = (noClicks * 47) % 360;
  const x = Math.cos((angle * Math.PI) / 180) * offset;
  const y = Math.sin((angle * Math.PI) / 180) * offset;
  btnNo.style.position = "relative";
  btnNo.style.left = `${x}px`;
  btnNo.style.top = `${y}px`;

  if (noClicks >= 3) {
    btnYes.style.transform = "scale(1.15)";
    btnYes.textContent = "点这里嘛 ♡♡♡";
  }
});

function spawnHearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.textContent = ["♡", "💕", "💗", "🌸"][i % 4];
    heart.style.cssText = `
      position: fixed;
      left: ${20 + Math.random() * 60}%;
      top: ${30 + Math.random() * 40}%;
      font-size: ${1 + Math.random()}rem;
      pointer-events: none;
      animation: pop-heart 1s ease forwards;
      animation-delay: ${i * 0.08}s;
      z-index: 50;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1500);
  }
}

const style = document.createElement("style");
style.textContent = `
  @keyframes pop-heart {
    0% { opacity: 1; transform: scale(0) translateY(0); }
    50% { opacity: 1; transform: scale(1.2) translateY(-30px); }
    100% { opacity: 0; transform: scale(0.8) translateY(-80px); }
  }
`;
document.head.appendChild(style);

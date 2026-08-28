const foods = [
  { name: "螺蛳粉", emoji: "🍜", message: "酸酸辣辣，今天就要嗦到满足！" },
  { name: "猪脚饭", emoji: "🍛", message: "肉香和米饭都到位，妥妥的快乐碳水。" },
  { name: "炸鸡", emoji: "🍗", message: "外酥里嫩，配一杯冰饮就完美啦。" },
  { name: "麻辣烫", emoji: "🍢", message: "想吃什么自己拿，今日自由度满分。" },
  { name: "黄焖鸡米饭", emoji: "🥘", message: "香喷喷的一锅，稳稳拿下这一顿。" },
  { name: "酸辣粉", emoji: "🥣", message: "酸辣开胃，给平凡的下午一点刺激。" },
  { name: "盖码饭", emoji: "🍱", message: "热气腾腾的家常味，永远不会出错。" },
  { name: "沙县小吃", emoji: "🥟", message: "拌面加蒸饺，简单又让人安心。" },
  { name: "烧烤", emoji: "🍖", message: "今天的快乐，得带点烟火气。" },
  { name: "肉夹馍", emoji: "🥙", message: "一口扎实的满足感，出发去吃！" },
  { name: "炒饭", emoji: "🍚", message: "镬气十足，吃完继续元气满满。" },
  { name: "小火锅", emoji: "🍲", message: "咕嘟咕嘟的热闹，治愈今天。" },
];

const modal = document.querySelector("#result-modal");
const chooseButton = document.querySelector("#choose-button");
const againButton = document.querySelector("#again-button");
const rouletteList = document.querySelector("#roulette-list");
const resultFood = document.querySelector("#result-food");
const resultMessage = document.querySelector("#result-message");
const closeControls = document.querySelectorAll("[data-close-modal]");
let isRolling = false;
let lastFocusedElement = null;

function foodMarkup(food) {
  return `<div class="roulette-item"><span aria-hidden="true">${food.emoji}</span><span>${food.name}</span></div>`;
}

function createRoulette(finalFood) {
  const startOffset = 2;
  const laps = 5;
  const list = [];

  for (let i = 0; i < foods.length * laps + startOffset + 2; i += 1) {
    list.push(foods[i % foods.length]);
  }

  // The displayed row at the stopping offset must be the same food we reveal below.
  // startOffset only controls where the spin begins; it must not shift the final choice.
  const finalIndex = foods.length * (laps - 1) + foods.indexOf(finalFood);
  rouletteList.innerHTML = list.map(foodMarkup).join("");
  rouletteList.style.transition = "none";
  rouletteList.style.transform = `translateY(-${startOffset * 57}px)`;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      rouletteList.style.transition = "transform 3.4s cubic-bezier(.14,.79,.13,1)";
      rouletteList.style.transform = `translateY(-${finalIndex * 57}px)`;
    });
  });
}

function closeModal() {
  if (isRolling) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  lastFocusedElement?.focus();
}

function chooseFood() {
  if (isRolling) return;

  isRolling = true;
  lastFocusedElement = document.activeElement;
  const finalFood = foods[Math.floor(Math.random() * foods.length)];

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  resultFood.textContent = "转转转……";
  resultMessage.textContent = "今天的美味正在靠近。";
  againButton.hidden = true;
  createRoulette(finalFood);

  window.setTimeout(() => {
    resultFood.textContent = `${finalFood.emoji} ${finalFood.name}`;
    resultMessage.textContent = finalFood.message;
    againButton.hidden = false;
    isRolling = false;
    againButton.focus();
  }, 3600);
}

chooseButton.addEventListener("click", chooseFood);
againButton.addEventListener("click", chooseFood);
closeControls.forEach((control) => control.addEventListener("click", closeModal));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

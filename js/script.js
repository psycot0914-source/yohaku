// お題の配列です。
// 配列とは、複数のデータを順番にまとめて扱うための仕組みです。
const prompts = [
  "最近うれしかったことは？",
  "今日、心が少し軽くなった瞬間は？",
  "今、自分に必要な休み方は？",
  "明日の自分へ、どんな声をかけたい？",
  "今の気持ちを色で表すと？"
];

let promptIndex = 0;

const promptButton = document.querySelector("#new-prompt");
const promptText = document.querySelector("#daily-prompt");

// ボタンが押されたら次のお題を表示します。
promptButton.addEventListener("click", () => {
  promptIndex = (promptIndex + 1) % prompts.length;
  promptText.textContent = prompts[promptIndex];
});

// 今日の日付を「2026年11月27日」のように表示します。
const dateElement = document.querySelector("#today-date");
const today = new Date();
dateElement.textContent = today.toLocaleDateString("ja-JP", {
  year: "numeric",
  month: "long",
  day: "numeric"
});
dateElement.dateTime = today.toISOString().slice(0, 10);

// チェック欄の状態をブラウザに保存します。
// localStorageは、ページを閉じても保存できるブラウザの機能です。
const checkboxes = document.querySelectorAll('input[name="journal-check"]');
const progressCopy = document.querySelector("#progress-copy");
const storageKey = "yuru-journal-checks";

function updateProgress() {
  const checkedCount = [...checkboxes].filter((checkbox) => checkbox.checked).length;

  if (checkedCount === 0) {
    progressCopy.textContent = "ひとつずつ、自分のペースで。";
  } else if (checkedCount < checkboxes.length) {
    progressCopy.textContent = `今日の問いを${checkedCount}つ、見つめました。`;
  } else {
    progressCopy.textContent = "今日のページ、完成です。おつかれさま。";
  }

  const savedChecks = [...checkboxes].map((checkbox) => checkbox.checked);
  localStorage.setItem(storageKey, JSON.stringify(savedChecks));
}

// 保存された状態があれば、読み込んだときにチェックを戻します。
const savedChecks = JSON.parse(localStorage.getItem(storageKey) || "[false,false,false]");

checkboxes.forEach((checkbox, index) => {
  checkbox.checked = Boolean(savedChecks[index]);
  checkbox.addEventListener("change", updateProgress);
});

updateProgress();

// スマホ用メニューの開閉
const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector("#site-nav");

menuButton.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

// メニュー内のリンクを押したらメニューを閉じます。
siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

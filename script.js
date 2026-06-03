const questions = [
  {
    text: "日本で最も人口が多い都市はどこですか？",
    choices: ["大阪市", "横浜市", "東京23区", "名古屋市"],
    answer: 2
  },
  {
    text: "世界で最も面積が大きい国はどこですか？",
    choices: ["中国", "アメリカ合衆国", "カナダ", "ロシア"],
    answer: 3
  },
  {
    text: "名画「モナ・リザ」を描いたのは誰ですか？",
    choices: ["ミケランジェロ", "レオナルド・ダ・ヴィンチ", "フェルメール", "ピカソ"],
    answer: 1
  },
  {
    text: "水が沸騰する温度は何度ですか（標準大気圧下）？",
    choices: ["90°C", "95°C", "100°C", "110°C"],
    answer: 2
  },
  {
    text: "太陽系で最も大きな惑星はどれですか？",
    choices: ["土星", "天王星", "海王星", "木星"],
    answer: 3
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const questionNumberEl = document.getElementById("question-number");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const choicesList = document.getElementById("choices-list");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const scoreText = document.getElementById("score-text");
const scoreMessage = document.getElementById("score-message");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  answered = false;

  feedbackEl.textContent = "";
  feedbackEl.className = "feedback hidden";
  nextBtn.classList.add("hidden");

  const q = questions[currentIndex];
  const total = questions.length;

  questionNumberEl.textContent = `問題 ${currentIndex + 1} / ${total}`;
  progressFill.style.width = `${(currentIndex / total) * 100}%`;
  questionText.textContent = q.text;

  choicesList.innerHTML = "";
  q.choices.forEach((choice, index) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.dataset.index = index;
    btn.addEventListener("click", handleAnswer);
    li.appendChild(btn);
    choicesList.appendChild(li);
  });
}

function handleAnswer(e) {
  if (answered) return;
  answered = true;

  const selected = parseInt(e.currentTarget.dataset.index, 10);
  const correct = questions[currentIndex].answer;
  const buttons = choicesList.querySelectorAll(".choice-btn");

  buttons.forEach((btn) => (btn.disabled = true));

  if (selected === correct) {
    score++;
    e.currentTarget.classList.add("correct");
    feedbackEl.textContent = "正解です！";
    feedbackEl.className = "feedback correct";
  } else {
    e.currentTarget.classList.add("incorrect");
    buttons[correct].classList.add("correct");
    feedbackEl.textContent = `不正解です。正解は「${questions[currentIndex].choices[correct]}」でした。`;
    feedbackEl.className = "feedback incorrect";
  }

  const isLast = currentIndex === questions.length - 1;
  nextBtn.textContent = isLast ? "結果を見る" : "次の問題へ";
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  progressFill.style.width = "100%";
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = questions.length;
  scoreText.textContent = `${total}問中 ${score}問正解`;

  let message;
  if (score === total) {
    message = "全問正解！完璧な結果です。おめでとうございます！";
  } else if (score >= 4) {
    message = "すばらしい成績です！あと少しで満点でした。";
  } else if (score >= 3) {
    message = "まずまずの結果です。もう一度チャレンジしてみましょう。";
  } else {
    message = "惜しい結果でした。復習してもう一度挑戦してみてください。";
  }
  scoreMessage.textContent = message;
}

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();

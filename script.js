const questions = [
    {
        question: "太宰府天満宮に祀られている人物は？",
        answers: ["源頼朝", "菅原道真", "福沢諭吉", "西郷隆盛"],
        correct: 1,
        explanation: "菅原道真は学問の神様として知られています。"
    },
    {
        question: "福岡名物の鍋料理といえば？",
        answers: ["水炊き", "寄せ鍋", "もつ鍋", "石狩鍋"],
        correct: 2,
        explanation: "もつ鍋は福岡を代表するグルメのひとつです。"
    },
    {
        question: "博多祇園山笠が奉納される神社は？",
        answers: ["櫛田神社", "住吉神社", "筥崎宮", "太宰府天満宮"],
        correct: 0,
        explanation: "博多祇園山笠は櫛田神社に奉納される祭りです。"
    }
];

let playerScore = 0;
let cpuScore = 0;
let questionIndex = 0;
let answered = false;
let cpuTimer;
let countdownTimer;
let countdownRemaining = 10;

function startGame() {
    playerScore = 0;
    cpuScore = 0;
    questionIndex = 0;
    countdownRemaining = 10;
    showQuestion();
}

function showQuestion() {
    if (questionIndex >= questions.length) {
        showResult();
        return;
    }

    answered = false;
    clearTimeout(cpuTimer);
    clearInterval(countdownTimer);
    countdownRemaining = 10;

    const q = questions[questionIndex];
    const progress = ((questionIndex + 1) / questions.length) * 100;

    document.getElementById("game").innerHTML = `
    <div class="progress-row">
      <span>QUESTION ${questionIndex + 1} / ${questions.length}</span>
      <div class="progress-track" id="countdownGauge" aria-label="残り時間">
        <div class="progress-fill" id="countdownFill" style="width:100%"></div>
      </div>
    </div>

    <div class="score">
      <div><span>YOU</span><b>${playerScore} 点</b></div>
      <div><span>CPU</span><b>${cpuScore} 点</b></div>
    </div>

    <div class="question">${q.question}</div>

    <p class="status" id="status">早押しを待っています…</p>

    <button class="buzz-btn" id="buzz" type="button" onclick="playerBuzz()">
      早押し！
    </button>

    <div class="answer-list" id="answers"></div>
  `;

    const randomTime = 3000 + Math.random() * 7000;
    cpuTimer = setTimeout(cpuBuzz, randomTime);

    countdownTimer = setInterval(() => {
        countdownRemaining--;
        const countdownFill = document.getElementById("countdownFill");
        if (countdownFill) {
            countdownFill.style.width = `${(countdownRemaining / 10) * 100}%`;
        }

        if (countdownRemaining <= 0) {
            clearInterval(countdownTimer);
            playerAnswer(-1);
        }
    }, 1000);
}

function playerBuzz() {
    if (answered) return;

    answered = true;
    clearTimeout(cpuTimer);
    clearInterval(countdownTimer);

    document.getElementById("status").textContent = "あなたの回答です！選んでください";
    document.getElementById("buzz").disabled = true;

    const q = questions[questionIndex];
    const answerArea = document.getElementById("answers");

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.className = "answer-btn";
        button.type = "button";
        button.addEventListener("click", function () {
            playerAnswer(index);
        });
        answerArea.appendChild(button);
    });
}

function playerAnswer(choice) {
    clearInterval(countdownTimer);
    clearTimeout(cpuTimer);

    const q = questions[questionIndex];

    if (choice < 0) {
        answered = true;
        const buzz = document.getElementById("buzz");
        if (buzz) buzz.disabled = true;
        showFeedback("時間切れ…", "正解は「" + q.answers[q.correct] + "」です。 " + q.explanation);
        return;
    }

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach((button, index) => {
        button.disabled = true;
        if (index === q.correct) button.classList.add("correct");
        if (index === choice && choice !== q.correct) button.classList.add("wrong");
    });

    if (choice === q.correct) {
        playerScore++;
        showFeedback("正解！", q.explanation);
    } else {
        showFeedback(
            "不正解…",
            "正解は「" + q.answers[q.correct] + "」です。 " + q.explanation
        );
    }

    updateScore();
}

function cpuBuzz() {
    if (answered) return;

    answered = true;
    clearInterval(countdownTimer);
    document.getElementById("buzz").disabled = true;
    document.getElementById("status").textContent = "CPUが早押し！考えています…";

    setTimeout(function () {
        const q = questions[questionIndex];
        const cpuCorrect = Math.random() < 0.7;

        if (cpuCorrect) {
            cpuScore++;
            showFeedback(
                "CPU正解！",
                "正解は「" + q.answers[q.correct] + "」です。 " + q.explanation,
                "CPU"
            );
        } else {
            showFeedback(
                "CPU不正解！",
                "正解は「" + q.answers[q.correct] + "」です。 " + q.explanation,
                "CPU"
            );
        }

        updateScore();
    }, 1000);
}

function updateScore() {
    const scoreItems = document.querySelectorAll(".score b");
    if (scoreItems.length === 2) {
        scoreItems[0].textContent = playerScore + " 点";
        scoreItems[1].textContent = cpuScore + " 点";
    }
}

function showFeedback(title, explanation) {
    const game = document.getElementById("game");
    const oldFeedback = game.querySelector(".feedback");
    if (oldFeedback) oldFeedback.remove();

    game.insertAdjacentHTML("beforeend", `
    <div class="feedback">
      <h2>${title}</h2>
      <p>${explanation}</p>
      <button class="next-btn" type="button" onclick="nextQuestion()">
        ${questionIndex === questions.length - 1 ? "結果を見る" : "次の問題へ"}
      </button>
    </div>
  `);
}

function nextQuestion() {
    clearTimeout(cpuTimer);
    clearInterval(countdownTimer);
    questionIndex++;
    countdownRemaining = 10;
    showQuestion();
}

function showResult() {
    let resultText = "";
    let resultMark = "";

    if (playerScore > cpuScore) {
        resultText = "あなたの勝ち！";
        resultMark = "WIN";
    } else if (playerScore < cpuScore) {
        resultText = "CPUの勝ち！";
        resultMark = "LOSE";
    } else {
        resultText = "引き分け！";
        resultMark = "DRAW";
    }

    document.getElementById("game").innerHTML = `
    <div class="result-card">
      <p class="eyebrow">FINAL RESULT · ${resultMark}</p>
      <h2>${resultText}</h2>
      <div class="score">
        <div><span>YOU</span><b>${playerScore} 点</b></div>
        <div><span>CPU</span><b>${cpuScore} 点</b></div>
      </div>
      <p>福岡クイズバトル終了！また挑戦しよう。</p>
      <button class="primary-btn" type="button" onclick="startGame()">
        もう一度対戦 <span aria-hidden="true">→</span>
      </button>
    </div>
  `;
}

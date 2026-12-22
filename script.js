const questions = [
    {
        question: "太宰府天満宮に祀られている人物は？",
        answers: ["源頼朝", "菅原道真", "福沢諭吉", "西郷隆盛"],
        correct: 1,
        explanation: "菅原道真は学問の神様として知られ、受験シーズンには多くの人が太宰府天満宮を訪れます。"
    },
    {
        question: "福岡名物の鍋料理といえば？",
        answers: ["キムチ鍋", "寄せ鍋", "もつ鍋", "石狩鍋"],
        correct: 2,
        explanation: "もつ鍋は牛や豚のもつを野菜と煮込む福岡の代表的な鍋料理です。水炊きも福岡を代表する鍋料理です。"
    },
    {
        question: "博多祇園山笠が奉納される神社は？",
        answers: ["櫛田神社", "住吉神社", "筥崎宮", "太宰府天満宮"],
        correct: 0,
        explanation: "博多祇園山笠は櫛田神社に奉納されます。櫛田神社は博多の総鎮守として親しまれています。"
    },
    {
        question: "福岡県の県庁所在地はどこ？",
        answers: ["北九州市", "久留米市", "福岡市", "飯塚市"],
        correct: 2,
        explanation: "福岡県庁は福岡市中央区にあります。福岡市は九州最大の人口を持つ政令指定都市です。"
    },
    {
        question: "博多ラーメンの特徴として正しいものは？",
        answers: ["味噌ベース", "塩ベース", "豚骨ベース", "醤油ベース"],
        correct: 2,
        explanation: "博多ラーメンは濃厚な豚骨スープと、細くまっすぐな麺が特徴です。"
    },
    {
        question: "福岡市の地下鉄空港線がターミナルとなる空港は？",
        answers: ["羽田空港", "長崎空港", "福岡空港", "熊本空港"],
        correct: 2,
        explanation: "福岡空港は市街地に近い県内の玄関口です。地下鉄空港線で博多駅へ直接アクセスできます。"
    },
    {
        question: "福岡県の銘菓「鶴乃子」はどの由来で名づけられた？",
        answers: ["鶴が舞う姿", "鶴の卵", "鶴の巣", "鶴の羽"],
        correct: 0,
        explanation: "鶴乃子は、鶴が翼を広げて舞う姿を表現したお菓子です。石村萬盛堂が製造しています。"
    },
    {
        question: "福岡県北九州市にある、世界遺産登録された産業遺産の一つは？",
        answers: ["八幡製鐵所", "佐賀バルーン", "諫早大水門", "別府地獄"],
        correct: 0,
        explanation: "官営八幡製鐵所は近代化産業遺産として世界遺産「明治日本の産業革命遺産」の一部に登録されています。"
    },
    {
        question: "福岡県を流れる川で最大のものは？",
        answers: ["筑後川", "遠賀川", "多々良川", "那珂川"],
        correct: 0,
        explanation: "筑後川は福岡県南部を流れ、九州で最大級の大きさを誇る一級河川です。"
    },
    {
        question: "博多織で最も特徴的な模様はどれ？",
        answers: ["市松模様", "献上柄", "青海波", "麻の葉"],
        correct: 1,
        explanation: "博多織の代表的な模様は献上柄です。縦糸と横糸の光沢が美しい伝統織物です。"
    },
    {
        question: "福岡県の県鳥は何？",
        answers: ["うぐいす", "ミヤマカケス", "カワセミ", "コジュケイ"],
        correct: 1,
        explanation: "福岡県の県鳥はミヤマカケスです。県南部の山地などに生息しています。"
    },
    {
        question: "福岡の屋台文化で楽しめる料理として一般的なのは？",
        answers: ["ラーメン", "すき焼き", "寿司", "うどん"],
        correct: 0,
        explanation: "福岡の屋台ではラーメンをはじめ、おでん、焼き鳥などを楽しめます。川沿いの夜景とともに人気です。"
    }
];

let playerScore = 0;
let cpuScore = 0;
let questionIndex = 0;
let answered = false;
let cpuTimer;
let countdownTimer;
let countdownRemaining = 10;
let cpuWasWrong = false;

function startGame() {
    playerScore = 0;
    cpuScore = 0;
    questionIndex = 0;
    countdownRemaining = 10;
    cpuWasWrong = false;
    showQuestion();
}

function showIntro() {
    clearTimeout(cpuTimer);
    clearInterval(countdownTimer);
    document.getElementById("game").innerHTML = `
      <div class="intro-visual" aria-hidden="true">
        <img class="intro-image" src="images/top.png" alt="">
      </div>
      <div class="intro-copy">
        <p class="eyebrow">VS CPUの早押しクイズバトル</p>
        <h2>福岡の魅力を、<br>クイズで答えろ！</h2>
        <p class="intro-text">福岡県の全ジャンルに<br>挑戦しよう</p>
        <button class="primary-btn" type="button" onclick="startGame()">
          対戦スタート <span aria-hidden="true">→</span>
        </button>
      </div>
    `;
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
    cpuWasWrong = false;
    clearTimeout(cpuTimer);
    clearInterval(countdownTimer);

    document.getElementById("status").textContent = "あなたの回答です！選んでください";
    document.getElementById("buzz").disabled = true;

    showAnswerChoices();
}

function showAnswerChoices() {
    const q = questions[questionIndex];
    const answerArea = document.getElementById("answers");
    answerArea.innerHTML = "";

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
    if (answered && choice >= 0 && cpuWasWrong) {
        return;
    }

    clearInterval(countdownTimer);
    clearTimeout(cpuTimer);
    answered = true;

    const q = questions[questionIndex];

    if (choice < 0) {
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
                "正解は「" + q.answers[q.correct] + "」です。 " + q.explanation
            );
            updateScore();
        } else {
            cpuWasWrong = true;
            answered = false;
            document.getElementById("status").textContent = "CPU不正解！今度はあなたの番です！";
            showAnswerChoices();

            countdownRemaining = 8;
            countdownTimer = setInterval(() => {
                countdownRemaining--;
                const countdownFill = document.getElementById("countdownFill");
                if (countdownFill) {
                    countdownFill.style.width = `${(countdownRemaining / 8) * 100}%`;
                }

                if (countdownRemaining <= 0) {
                    clearInterval(countdownTimer);
                    playerAnswer(-1);
                }
            }, 1000);
        }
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
    cpuWasWrong = false;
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
      <div class="result-actions">
        <button class="primary-btn" type="button" onclick="startGame()">
          もう一度対戦 <span aria-hidden="true">→</span>
        </button>
        <button class="secondary-btn" type="button" onclick="showIntro()">
          トップへ戻る
        </button>
      </div>
    </div>
  `;
}

const quizData = [
    {
        question: "Co vypíše kód: print(7 // 2)?",
        options: ["3.5", "3", "3.0", "Error"],
        correct: 1 // Index of correct answer
    },
    {
        question: "Který operátor použiješ pro zbytek po dělení?",
        options: ["/", "//", "%", "#"],
        correct: 2
    },
    {
        question: "Je výraz (10 <= 15 <= 20) v Pythonu platný?",
        options: ["Ano, vrátí True", "Ne, musí se použít AND", "Ano, ale vrátí False", "Ne, to je syntax error"],
        correct: 0
    },
    {
        question: "Co vypíše: print('A', 'B', sep='-')?",
        options: ["A B", "AB", "A-B", "A- B"],
        correct: 2
    }
];

const startBtn = document.getElementById('start-quiz');
const quizContent = document.getElementById('quiz-content');
const questionBox = document.getElementById('question-box');
const optionsBox = document.getElementById('options-box');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');

let currentQuestion = 0;
let score = 0;

startBtn.addEventListener('click', () => {
    startBtn.classList.add('hidden');
    quizContent.classList.remove('hidden');
    loadQuestion();
});

function loadQuestion() {
    const data = quizData[currentQuestion];
    questionBox.innerHTML = `<h3>${currentQuestion + 1}. ${data.question}</h3>`;
    optionsBox.innerHTML = '';
    feedback.innerHTML = '';
    nextBtn.classList.add('hidden');

    data.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('quiz-option');
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsBox.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btn) {
    const data = quizData[currentQuestion];
    const allBtns = optionsBox.querySelectorAll('.quiz-option');
    
    // Disable all buttons
    allBtns.forEach(b => b.onclick = null);

    if (selectedIndex === data.correct) {
        btn.classList.add('correct');
        feedback.innerHTML = '<span style="color: #00ff80">Správně! Jsi BOREC.</span>';
        score++;
    } else {
        btn.classList.add('incorrect');
        allBtns[data.correct].classList.add('correct');
        feedback.innerHTML = '<span style="color: #ff0050">Chyba! Ale chybami se člověk učí.</span>';
    }

    nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    quizContent.innerHTML = `
        <h3>Kvíz dokončen!</h3>
        <p style="font-size: 1.5rem; margin: 1rem 0;">Tvé skóre: <span class="highlight">${score}/${quizData.length}</span></p>
        <p>${score === quizData.length ? "Gratuluji, jsi certifikovaný BOREC! 🚀" : "Dobrá práce, ještě trochu potrénuj! 📚"}</p>
        <button onclick="location.reload()" class="btn-primary" style="margin-top: 2rem;">Zkusit znovu</button>
    `;
}

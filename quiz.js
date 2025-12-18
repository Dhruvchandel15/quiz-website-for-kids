// QUESTION BANK (subjects -> levels -> arrays of 10 each)
const QUESTIONS = [
  // MATH
  {
    id: "math",
    title: "Math Adventure",
    levels: {
      easy: [
        { q: "What is 2 + 3?", options: ["4","5","6","7"], answer: 1 },
        { q: "Which number comes after 9?", options: ["8","10","11","12"], answer: 1 },
        { q: "What is 5 - 2?", options: ["2","3","4","5"], answer: 1 },
        { q: "How many sides does a triangle have?", options: ["3","4","5","6"], answer: 0 },
        { q: "Which is the largest number?", options: ["12","20","15","10"], answer: 1 },
        { q: "What is 3 + 7?", options: ["10","9","11","8"], answer: 0 },
        { q: "What comes before 15?", options: ["14","16","13","12"], answer: 0 },
        { q: "Which is an even number?", options: ["3","7","10","5"], answer: 2 },
        { q: "How many fingers do you have?", options: ["8","9","10","11"], answer: 2 },
        { q: "What is 4 x 2?", options: ["6","7","8","9"], answer: 2 }
      ],
      medium: [
        { q: "What is 12 ÷ 3?", options: ["3","4","5","6"], answer: 1 },
        { q: "5 x 5 = ?", options: ["20","25","30","35"], answer: 1 },
        { q: "Which number is prime?", options: ["4","6","7","8"], answer: 2 },
        { q: "10 + 15 = ?", options: ["24","25","26","27"], answer: 1 },
        { q: "20 - 8 = ?", options: ["10","11","12","13"], answer: 2 },
        { q: "7 x 2 = ?", options: ["13","14","15","16"], answer: 1 },
        { q: "18 ÷ 2 = ?", options: ["7","8","9","10"], answer: 2 },
        { q: "Which is greater: 15 or 12?", options: ["12","15"], answer: 1 },
        { q: "What is 9 + 6?", options: ["14","15","16","17"], answer: 2 },
        { q: "What is 8 x 3?", options: ["21","22","23","24"], answer: 3 }
      ],
      hard: [
        { q: "What is 25 ÷ 5?", options: ["4","5","6","7"], answer: 1 },
        { q: "12 x 3 = ?", options: ["35","36","37","38"], answer: 1 },
        { q: "Which number is prime?", options: ["15","17","18","20"], answer: 1 },
        { q: "30 - 17 = ?", options: ["12","13","14","15"], answer: 1 },
        { q: "45 ÷ 9 = ?", options: ["4","5","6","7"], answer: 1 },
        { q: "11 x 4 = ?", options: ["43","44","45","46"], answer: 1 },
        { q: "19 + 8 = ?", options: ["26","27","28","29"], answer: 1 },
        { q: "50 - 33 = ?", options: ["16","17","18","19"], answer: 1 },
        { q: "7 x 6 = ?", options: ["41","42","43","44"], answer: 1 },
        { q: "81 ÷ 9 = ?", options: ["8","9","10","11"], answer: 1 }
      ]
    }
  },

  // READING
  {
    id: "reading",
    title: "Reading Quest",
    levels: {
      easy: [
        { q: "Which word is a fruit?", options: ["Car","Apple","Chair","Dog"], answer: 1 },
        { q: "Which animal says 'meow'?", options: ["Dog","Cat","Cow","Sheep"], answer: 1 },
        { q: "Which is a letter 'B'?", options: ["A","B","C","D"], answer: 1 },
        { q: "Which word rhymes with 'hat'?", options: ["Cat","Dog","Sun","Tree"], answer: 0 },
        { q: "Which is a vehicle?", options: ["Apple","Car","Dog","Tree"], answer: 1 },
        { q: "Which word is opposite of 'hot'?", options: ["Cold","Warm","Sun","Fire"], answer: 0 },
        { q: "Which animal can fly?", options: ["Dog","Cat","Bird","Elephant"], answer: 2 },
        { q: "Which word is a color?", options: ["Blue","Chair","Table","Run"], answer: 0 },
        { q: "Which word is a number?", options: ["Five","Cat","Blue","Run"], answer: 0 },
        { q: "Which is a greeting?", options: ["Hello","Tree","Apple","Car"], answer: 0 }
      ],
      medium: [
        { q: "Which word starts with 'S'?", options: ["Sun","Moon","Star","Tree"], answer: 0 },
        { q: "Which word ends with 't'?", options: ["Cat","Dog","Bird","Fish"], answer: 0 },
        { q: "Pick the noun", options: ["Run","Apple","Jump","Play"], answer: 1 },
        { q: "Which is a verb?", options: ["Dog","Run","Car","Tree"], answer: 1 },
        { q: "Which word rhymes with 'day'?", options: ["Bay","Cat","Sun","Car"], answer: 0 },
        { q: "Which word is a plural?", options: ["Cats","Dog","Apple","Tree"], answer: 0 },
        { q: "Pick the adjective", options: ["Happy","Run","Car","Tree"], answer: 0 },
        { q: "Which word is opposite of 'up'?", options: ["Down","Left","Right","Forward"], answer: 0 },
        { q: "Which word starts with 'M'?", options: ["Moon","Sun","Star","Tree"], answer: 0 },
        { q: "Which word is a preposition?", options: ["Under","Run","Cat","Sun"], answer: 0 }
      ],
      hard: [
        { q: "Which word is a synonym of 'big'?", options: ["Small","Large","Tiny","Short"], answer: 1 },
        { q: "Which word is a synonym of 'happy'?", options: ["Sad","Joyful","Angry","Tired"], answer: 1 },
        { q: "Pick the adverb", options: ["Quickly","Slow","Fast","Slowly"], answer: 0 },
        { q: "Which word is antonym of 'cold'?", options: ["Hot","Warm","Cool","Freeze"], answer: 0 },
        { q: "Which word has 3 syllables?", options: ["Elephant","Cat","Dog","Bat"], answer: 0 },
        { q: "Pick the pronoun", options: ["He","Dog","Cat","Tree"], answer: 0 },
        { q: "Which is a conjunction?", options: ["And","Run","Sun","Dog"], answer: 0 },
        { q: "Pick the interjection", options: ["Wow","Run","Sun","Dog"], answer: 0 },
        { q: "Which word is an adjective?", options: ["Beautiful","Run","Cat","Dog"], answer: 0 },
        { q: "Which word is a noun?", options: ["Apple","Run","Blue","Quickly"], answer: 0 }
      ]
    }
  },

  // SCIENCE
  {
    id: "science",
    title: "Science Lab",
    levels: {
      easy: [
        { q: "Which planet is closest to the Sun?", options: ["Earth","Venus","Mercury","Mars"], answer: 2 },
        { q: "Which one is a mammal?", options: ["Shark","Whale","Frog","Crocodile"], answer: 1 },
        { q: "What do plants need to grow?", options: ["Water","Sunlight","Soil","All of these"], answer: 3 },
        { q: "Which is a source of light?", options: ["Moon","Sun","Earth","Water"], answer: 1 },
        { q: "What gas do humans breathe in?", options: ["Oxygen","Carbon dioxide","Hydrogen","Nitrogen"], answer: 0 },
        { q: "Which animal lays eggs?", options: ["Dog","Cat","Chicken","Elephant"], answer: 2 },
        { q: "What is H2O?", options: ["Oxygen","Water","Hydrogen","Salt"], answer: 1 },
        { q: "Which is a planet?", options: ["Sun","Moon","Mars","Comet"], answer: 2 },
        { q: "Which sense helps you taste food?", options: ["Sight","Smell","Taste","Hearing"], answer: 2 },
        { q: "What do bees make?", options: ["Milk","Honey","Eggs","Juice"], answer: 1 }
      ],
      medium: [
        { q: "Which planet is known as Red Planet?", options: ["Mars","Earth","Jupiter","Venus"], answer: 0 },
        { q: "Which is a reptile?", options: ["Frog","Snake","Whale","Dog"], answer: 1 },
        { q: "Which gas do plants release?", options: ["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"], answer: 0 },
        { q: "Which organ pumps blood?", options: ["Liver","Heart","Lungs","Kidney"], answer: 1 },
        { q: "What do we use to see objects far away?", options: ["Microscope","Telescope","Magnifier","Binoculars"], answer: 1 },
        { q: "Which is a solid?", options: ["Water","Ice","Steam","Vapor"], answer: 1 },
        { q: "Which animal lives in water?", options: ["Dog","Shark","Cat","Lion"], answer: 1 },
        { q: "Which part of plant makes food?", options: ["Leaf","Root","Stem","Flower"], answer: 0 },
        { q: "Which planet has rings?", options: ["Earth","Saturn","Mars","Venus"], answer: 1 },
        { q: "Which sense helps you hear?", options: ["Sight","Smell","Taste","Hearing"], answer: 3 }
      ],
      hard: [
        { q: "What is the chemical symbol for water?", options: ["O2","H2O","CO2","HO"], answer: 1 },
        { q: "Which gas is needed for burning?", options: ["Oxygen","Carbon","Hydrogen","Nitrogen"], answer: 0 },
        { q: "What is the largest planet?", options: ["Earth","Jupiter","Mars","Venus"], answer: 1 },
        { q: "What force keeps us on the ground?", options: ["Magnetism","Gravity","Friction","Electricity"], answer: 1 },
        { q: "Which planet is farthest from Sun?", options: ["Neptune","Pluto","Uranus","Mars"], answer: 0 },
        { q: "What is the boiling point of water?", options: ["90°C","100°C","110°C","120°C"], answer: 1 },
        { q: "Which organ helps in digestion?", options: ["Heart","Stomach","Lungs","Kidney"], answer: 1 },
        { q: "What is the main gas in air?", options: ["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], answer: 1 },
        { q: "Which is a non-renewable energy?", options: ["Solar","Wind","Coal","Hydro"], answer: 2 },
        { q: "Which part of plant absorbs water?", options: ["Leaf","Root","Stem","Flower"], answer: 1 }
      ]
    }
  }
];

// QUIZ LOGIC (runs on quiz.html)
document.addEventListener('DOMContentLoaded', () => {
  if (!location.pathname.includes('quiz.html')) return;

  // If user not logged in -> ask to login
  const current = localStorage.getItem('currentUser');
  if (!current) {
    alert('Please login to play quizzes.');
    window.location.href = 'index.html';
    return;
  }

  // Elements
  const userArea = document.getElementById('userArea');
  const subjectSelect = document.getElementById('subjectSelect');
  const levelSelect = document.getElementById('levelSelect');
  const startBtn = document.getElementById('startQuizBtn');
  const selectionArea = document.getElementById('selectionArea');
  const quizContainer = document.getElementById('quizContainer');
  const questionText = document.getElementById('questionText');
  const optionsBox = document.getElementById('options');
  const nextBtn = document.getElementById('nextBtn');
  const progressBar = document.getElementById('progressBar');
  const resultContainer = document.getElementById('resultContainer');
  const resultText = document.getElementById('resultText');
  const percentText = document.getElementById('percentText');
  const retryBtn = document.getElementById('retryBtn');
  const leaderboardBtn = document.getElementById('leaderboardBtn');

  userArea.innerText = `Hello, ${current}`;

  // preselect subject if passed via query ?subject=math
  const urlParams = new URLSearchParams(window.location.search);
  const qs = urlParams.get('subject');
  if (qs) {
    subjectSelect.value = qs;
  }

  let bank = null, currentQuestions = [], currentIndex = 0, score = 0, currentSubject = '', currentLevel = '';

  startBtn.addEventListener('click', () => {
    currentSubject = subjectSelect.value;
    currentLevel = levelSelect.value;
    bank = QUESTIONS.find(b => b.id === currentSubject);
    currentQuestions = bank.levels[currentLevel].slice(); // copy
    currentIndex = 0; score = 0;
    selectionArea.style.display = 'none';
    quizContainer.style.display = 'block';
    updateProgress();
    renderQuestion();
  });

  function renderQuestion() {
    const cur = currentQuestions[currentIndex];
    questionText.innerText = `${currentIndex + 1}. ${cur.q}`;
    optionsBox.innerHTML = '';
    cur.options.forEach((opt, idx) => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.innerText = opt;
      b.onclick = () => selectOption(idx, b);
      optionsBox.appendChild(b);
    });
  }

  function selectOption(idx, btnEl) {
    const cur = currentQuestions[currentIndex];
    Array.from(optionsBox.children).forEach(ch => ch.disabled = true);
    if (idx === cur.answer) {
      btnEl.classList.add('correct');
      score++;
    } else {
      btnEl.classList.add('wrong');
      const correctBtn = optionsBox.children[cur.answer];
      if (correctBtn) correctBtn.classList.add('correct');
    }
  }

  nextBtn.addEventListener('click', () => {
    currentIndex++;
    updateProgress();
    if (currentIndex < currentQuestions.length) {
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  function updateProgress() {
    const percent = ((currentIndex) / currentQuestions.length) * 100;
    progressBar.style.width = percent + '%';
  }

  function finishQuiz() {
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    const total = currentQuestions.length;
    const percent = Math.round((score / total) * 100);
    resultText.innerText = `You scored ${score} out of ${total}!`;
    percentText.innerText = `Your accuracy: ${percent}%`;
    saveProgressAndLeaderboard(current, currentSubject, currentLevel, score, total, percent);
  }

  function saveProgressAndLeaderboard(user, subject, level, scoreVal, total, percent) {
    // Save progress per-user
    let progressData = JSON.parse(localStorage.getItem('progressData') || '{}');
    if (!progressData[user]) progressData[user] = {};
    progressData[user][`${subject}_${level}`] = { score: scoreVal, total, percent, date: new Date().toLocaleDateString() };
    localStorage.setItem('progressData', JSON.stringify(progressData));

    // Append to leaderboard array
    let lb = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    lb.push({ name: user, subject, level, score: scoreVal, total, percent, date: new Date().toLocaleDateString() });
    localStorage.setItem('leaderboard', JSON.stringify(lb));
  }

  retryBtn.addEventListener('click', () => location.href = 'quiz.html');
  leaderboardBtn.addEventListener('click', () => location.href = 'leaderboard.html');
});

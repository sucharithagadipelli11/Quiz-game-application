const questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
        answer: "Delhi"
    },
    {
        question: "Which language is used for web development?",
        options: ["Python", "JavaScript", "C++", "Java"],
        answer: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Trainer Markup Language",
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "None"
        ],
        answer: "Hyper Text Markup Language"
    }
];

let current = 0;
let score = 0;

function loadQuestion() {
    let q = questions[current];

    document.getElementById("question").innerText = q.question;

    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        let btn = document.createElement("div");
        btn.classList.add("option");
        btn.innerText = option;

        btn.onclick = () => checkAnswer(option);

        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selected) {
    if (selected === questions[current].answer) {
        score++;
    }
}

function nextQuestion() {
    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("question").innerHTML = "Quiz Completed!";
        document.getElementById("options").innerHTML = "";
        document.getElementById("score").innerText =
            "Your Score: " + score + "/" + questions.length;
    }
}

loadQuestion();
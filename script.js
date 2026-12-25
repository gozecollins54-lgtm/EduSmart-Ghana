// ========================================
// EDUSMART GHANA
// Empowering Teachers. Inspiring Learners.
// ========================================

console.log("Welcome to EduSmart Ghana!");

// ========================================
// 1. WELCOME FUNCTION
// ========================================

function welcomeUser() {
    alert(
        "Welcome to EduSmart Ghana! " +
        "Empowering Teachers. Inspiring Learners."
    );
}

// ========================================
// 2. HTML TEXT PROTECTION
// ========================================

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// ========================================
// 3. MATHEMATICS TUTOR
// ========================================

function solveMath() {

    const question = document.getElementById("math-question");
    const level = document.getElementById("level");
    const answer = document.getElementById("answer");

    if (!question || !level || !answer) {
        alert("Mathematics Tutor elements not found.");
        return;
    }

    if (!level.value) {
        answer.innerHTML = "Please select your educational level.";
        return;
    }

    if (!question.value.trim()) {
        answer.innerHTML = "Please enter a mathematics question.";
        return;
    }

    answer.innerHTML = `
        <h3>EduSmart Mathematics Tutor</h3>

        <p><strong>Educational Level:</strong>
        ${escapeHTML(level.value)}</p>

        <p><strong>Your Question:</strong>
        ${escapeHTML(question.value)}</p>

        <p>Your question has been received successfully.</p>

        <p>AI mathematical solutions will be provided
        through the connected AI service.</p>
    `;
}

// ========================================
// END OF PART 1
// ========================================
// ========================================
// 4. MATHEMATICS PRACTICE QUESTIONS
// ========================================

const questions = [
    {
        question: "What is 12 + 8?",
        options: [18, 20, 22, 25],
        correct: 20
    },
    {
        question: "What is 15 - 7?",
        options: [6, 7, 8, 9],
        correct: 8
    },
    {
        question: "What is 6 × 4?",
        options: [20, 22, 24, 26],
        correct: 24
    },
    {
        question: "What is 36 ÷ 6?",
        options: [4, 5, 6, 8],
        correct: 6
    },
    {
        question: "What is 9 × 5?",
        options: [35, 40, 45, 50],
        correct: 45
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;


// ========================================
// 5. START MATHEMATICS PRACTICE
// ========================================

function startPractice() {

    currentQuestion = 0;
    score = 0;
    answered = false;

    displayQuestion();
}


// ========================================
// 6. DISPLAY QUESTIONS
// ========================================

function displayQuestion() {

    const message =
        document.getElementById("practice-area") ||
        document.getElementById("practice") ||
        document.getElementById("message");

    if (!message) {
        alert("Mathematics practice area not found.");
        return;
    }

    if (currentQuestion >= questions.length) {
        showResult();
        return;
    }

    answered = false;

    const q = questions[currentQuestion];

    message.innerHTML = `
        <h3>EduSmart Mathematics Practice</h3>

        <p>
            Question ${currentQuestion + 1}
            of ${questions.length}
        </p>

        <h3>${escapeHTML(q.question)}</h3>

        <div id="options">
            ${q.options.map(option => `
                <button onclick="checkAnswer(${option})">
                    ${option}
                </button>
            `).join("")}
        </div>

        <p id="practice-feedback"></p>

        <p>Current Score: ${score}</p>

        <button id="next-button"
            onclick="nextQuestion()"
            disabled>
            Next Question
        </button>
    `;
}


// ========================================
// 7. CHECK ANSWERS
// ========================================

function checkAnswer(selected) {

    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].correct;

    const feedback =
        document.getElementById("practice-feedback");

    if (selected === correct) {

        score++;

        feedback.innerHTML =
            "Correct! Excellent work!";

    } else {

        feedback.innerHTML =
            `Incorrect. The correct answer is ${correct}.`;

    }

    document.querySelectorAll("#options button")
        .forEach(button => {
            button.disabled = true;
        });

    document.getElementById("next-button").disabled = false;
}


// ========================================
// 8. NEXT QUESTION
// ========================================

function nextQuestion() {

    if (!answered) return;

    currentQuestion++;

    displayQuestion();
}


// ========================================
// 9. DISPLAY FINAL RESULT
// ========================================

function showResult() {

    const message =
        document.getElementById("practice-area") ||
        document.getElementById("practice") ||
        document.getElementById("message");

    if (!message) return;

    const percentage =
        Math.round((score / questions.length) * 100);

    message.innerHTML = `

        <h2>Practice Completed!</h2>

        <h3>Your Score: ${score}/${questions.length}</h3>

        <h3>Performance: ${percentage}%</h3>

        <p>
            ${percentage >= 80
                ? "Excellent performance! Keep it up!"
                : percentage >= 50
                ? "Good effort! Keep practising."
                : "Don't give up! More practice will help you improve."
            }
        </p>

        <button onclick="startPractice()">
            Try Again
        </button>

    `;
}


// ========================================
// END OF PART 2
// ========================================
// ========================================
// 10. SNAP & SOLVE IMAGE PREVIEW
// ========================================

function previewQuestionImage(event) {

    const file = event.target.files[0];

    const preview = document.getElementById("image-preview");

    if (!preview) {
        alert("Image preview area not found.");
        return;
    }

    if (!file) {
        preview.innerHTML = "";
        return;
    }

    if (!file.type.startsWith("image/")) {

        preview.innerHTML = "Please select a valid image.";

        event.target.value = "";

        return;
    }

    if (file.size > 5 * 1024 * 1024) {

        preview.innerHTML = "Image must not exceed 5MB.";

        event.target.value = "";

        return;
    }

    const imageURL = URL.createObjectURL(file);

    preview.innerHTML = `
        <h3>Question Image Preview</h3>

        <img
            src="${imageURL}"
            alt="Mathematics Question"
            style="max-width:100%; height:auto; border-radius:10px;"
        >

        <p>Image uploaded successfully!</p>
    `;
}


// ========================================
// END OF PART 3
// ========================================
// ========================================
// 11. PROFESSIONAL LESSON PLAN GENERATOR
// ========================================

function generateLessonPlan() {

    const subject = document.getElementById("subject").value.trim();
    const level = document.getElementById("class-level").value.trim();
    const topic = document.getElementById("topic").value.trim();
    const duration = document.getElementById("duration").value.trim();

    const result = document.getElementById("lesson-result");

    if (!subject || !level || !topic || !duration) {
        result.innerHTML = "<p>Please complete all fields.</p>";
        return;
    }

    const safeSubject = escapeHTML(subject);
    const safeLevel = escapeHTML(level);
    const safeTopic = escapeHTML(topic);
    const safeDuration = escapeHTML(duration);

    const objectives = [
        `Explain the meaning of ${safeTopic}.`,
        `Identify important concepts related to ${safeTopic}.`,
        `Give relevant examples of ${safeTopic}.`,
        `Demonstrate understanding through classroom activities.`
    ];

    const materials = [
        "Relevant textbooks",
        "Pictures and charts",
        "Teaching and learning materials",
        "Activity cards",
        "Chalkboard and chalk",
        "Worksheets"
    ];

    const phases = [

        {
            title: "PHASE 1: STARTER / INTRODUCTION",

            teacher: [
                "Welcomes learners and prepares them for the lesson.",
                `Introduces a familiar situation related to ${safeTopic}.`,
                "Asks questions to establish learners' previous knowledge.",
                `Introduces the topic: ${safeTopic}.`
            ],

            learner: [
                "Respond to the teacher's greeting.",
                "Listen to the introductory situation.",
                "Answer the teacher's questions.",
                "Share relevant experiences."
            ]
        },

        {
            title: "PHASE 2: MAIN LESSON DEVELOPMENT",

            teacher: [
                `Introduces the key concepts of ${safeTopic}.`,
                "Explains the concepts using simple language.",
                "Uses relevant teaching and learning materials.",
                "Provides clear examples.",
                "Guides learners through the examples step by step.",
                "Asks questions to check understanding."
            ],

            learner: [
                "Listen to the explanation.",
                "Observe the teaching materials.",
                "Participate in the demonstration.",
                "Study and discuss the examples.",
                "Follow the teacher's instructions.",
                "Answer questions."
            ]
        },

        {
            title: "PHASE 3: GROUP WORK / APPLICATION",

            teacher: [
                "Divides learners into small groups.",
                `Provides group activities related to ${safeTopic}.`,
                "Explains the instructions clearly.",
                "Moves around to guide learners.",
                "Invites groups to present their findings.",
                "Provides corrections and reinforcement."
            ],

            learner: [
                "Form groups.",
                "Listen to instructions.",
                "Complete the assigned activities.",
                "Discuss their findings.",
                "Present their work.",
                "Make corrections."
            ]
        },

        {
            title: "PHASE 4: EVALUATION",

            teacher: [
                "Gives individual exercises.",
                "Asks learners questions about the lesson.",
                "Observes learners' performance.",
                "Marks their work and provides feedback."
            ],

            learner: [
                "Answer the questions.",
                "Complete the individual exercises.",
                "Listen to feedback.",
                "Correct their mistakes."
            ]
        }

    ];

    const assessment = [
        `Explain the meaning of ${safeTopic}.`,
        `Mention two important ideas about ${safeTopic}.`,
        `Give two examples related to ${safeTopic}.`,
        `Complete an activity based on ${safeTopic}.`,
        `Explain one thing you have learnt from the lesson.`
    ];

    let lessonDevelopment = "";

    phases.forEach(phase => {

        lessonDevelopment += `
            <h3>${phase.title}</h3>

            <table border="1" cellpadding="8" width="100%">

                <tr>
                    <th>Teacher Activities</th>
                    <th>Learner Activities</th>
                </tr>

                <tr>
                    <td>
                        ${createActivityList(phase.teacher)}
                    </td>

                    <td>
                        ${createActivityList(phase.learner)}
                    </td>
                </tr>

            </table>
        `;

    });

    result.innerHTML = `

        <div id="lesson-plan-content">

            <h2>EDUSMART GHANA</h2>

            <h3>PROFESSIONAL LESSON PLAN</h3>

            <p><strong>Subject:</strong> ${safeSubject}</p>

            <p><strong>Class:</strong> ${safeLevel}</p>

            <p><strong>Topic:</strong> ${safeTopic}</p>

            <p><strong>Duration:</strong> ${safeDuration}</p>

            <h3>1. SUBJECT</h3>
            <p>${safeSubject}</p>

            <h3>2. TOPIC</h3>
            <p>${safeTopic}</p>

            <h3>3. PREVIOUS KNOWLEDGE</h3>

            <p>
                Learners are expected to have some previous knowledge
                and experiences related to ${safeTopic}.
            </p>

            <h3>4. LEARNING OBJECTIVES</h3>

            <p>By the end of the lesson, learners should be able to:</p>

            ${createActivityList(objectives)}

            <h3>5. CORE COMPETENCIES</h3>

            <ul>
                <li>Critical Thinking and Problem Solving</li>
                <li>Communication and Collaboration</li>
                <li>Creativity and Innovation</li>
                <li>Personal Development and Leadership</li>
                <li>Digital Literacy where appropriate</li>
            </ul>

            <h3>6. TEACHING AND LEARNING MATERIALS</h3>

            ${createActivityList(materials)}

            <h3>7. LESSON DEVELOPMENT</h3>

            ${lessonDevelopment}

            <h3>8. ASSESSMENT / EVALUATION</h3>

            ${createActivityList(assessment)}

            <h3>9. DIFFERENTIATION AND INCLUSION</h3>

            <ul>
                <li>Provide additional explanations for learners who need support.</li>
                <li>Use concrete materials and visual aids.</li>
                <li>Give challenging activities to advanced learners.</li>
                <li>Encourage peer support and cooperation.</li>
                <li>Ensure every learner participates.</li>
            </ul>

            <h3>10. CONCLUSION</h3>

            <p>
                The teacher summarises the main ideas and reinforces
                the knowledge acquired during the lesson.
            </p>

        </div>

    `;

}


// ========================================
// 12. LESSON PLAN ACTIVITY DISPLAY
// ========================================

function createActivityList(activities) {

    return `
        <ol>
            ${activities.map(activity => `
                <li>${escapeHTML(activity)}</li>
            `).join("")}
        </ol>
    `;

}


// ========================================
// END OF PART 4
// ========================================
// ========================================
// 13. DOWNLOAD LESSON PLAN AS PDF
// ========================================

function downloadLessonPlanPDF() {

    const content = document.getElementById("lesson-plan-content");

    if (!content) {
        alert("Please generate a lesson plan first.");
        return;
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("PDF service is not loaded. Please check the PDF library.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
    });

    const text = content.innerText;

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const margin = 15;
    const usableWidth = pageWidth - (margin * 2);

    const lines = pdf.splitTextToSize(text, usableWidth);

    let y = 20;

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);

    pdf.text("EDUSMART GHANA", pageWidth / 2, y, {
        align: "center"
    });

    y += 10;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);

    pdf.text(
        "Empowering Teachers. Inspiring Learners.",
        pageWidth / 2,
        y,
        { align: "center" }
    );

    y += 12;

    pdf.setFontSize(10);

    lines.forEach(function(line) {

        if (y > pageHeight - 15) {
            pdf.addPage();
            y = 20;
        }

        pdf.text(line, margin, y);

        y += 5;

    });

    pdf.save("EduSmart_Ghana_Lesson_Plan.pdf");

    alert("Your lesson plan has been downloaded successfully!");

}


// ========================================
// END OF EDUSMART GHANA SCRIPT
// ========================================
// ========================================
// MATHEMATICS PRACTICE CONNECTION FIX
// ========================================

function showMode(mode) {

    if (mode === "practice") {

        const area = document.getElementById("mode-message");

        if (!area) {
            alert("Practice display area not found.");
            return;
        }

        area.id = "practice-area";

        startPractice();
    }

}
document.addEventListener("DOMContentLoaded", () => {
  const quizContainerDisplay = document.getElementById("quiz-container");
  const questionContainerDisplay =
    document.getElementById("question-container");
  const questionTextDisplay = document.getElementById("question-text");
  const choicesListDisplay = document.getElementById("choices-list");
  const nextButtonDisplay = document.getElementById("next-btn");
  const resultContainerDisplay = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");
  const restartBtnDisplay = document.getElementById("restart-btn");
  const startBtnDisplay = document.getElementById("start-btn");

  const questions = [
    {
      question: "What is the capital of France?",
      choices: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris",
      marks: 2,
    },
    {
      question: "Which planet is known as the Red Planet?",
      choices: ["Mars", "Venus", "Jupiter", "Saturn"],
      answer: "Mars",
      marks: 2,
    },
    {
      question: "Who wrote 'Hamlet'?",
      choices: [
        "Charles Dickens",
        "Jane Austen",
        "William Shakespeare",
        "Mark Twain",
      ],
      answer: "William Shakespeare",
      marks: 2,
    },
  ];

  let index = 0; // Tells the page no.
  let counter = 0; // To give ids to the choices
  let answersId = -1; // Answer's id
  let chosenAnswerId = -1; // Chosen answer's Id
  let score = 0; // To calculate the score

  // console.log("Answer id's : ", answersId);

  // Task 1: Grab the start button and on clicking , the first question along with the choices and next button should render

  startBtnDisplay.addEventListener("click", () => {
    renderQuizPage(index);
  });

  function renderQuizPage(indexQuestions) {
    questionContainerDisplay.classList.remove("hidden");

    questionTextDisplay.textContent = questions[indexQuestions].question;

    choicesListDisplay.innerHTML = "";

    startBtnDisplay.classList.add("hidden");

    // for (let i = 0; i < 4; i++) {
    //   const choice = document.createElement("li");
    //   choice.textContent = questions[indexQuestions].choices[i];
    //   choice.id = ++counter;

    // if (choice.textContent === questions[indexQuestions].answer) {
    //   answersId = parseInt(choice.id);
    // }

    //   choicesListDisplay.appendChild(choice);
    // }

    //Or

    questions[indexQuestions].choices.forEach((choiceItem) => {
      const choice = document.createElement("li");
      choice.textContent = choiceItem;
      choice.id = ++counter;

      if (choice.textContent === questions[indexQuestions].answer) {
        answersId = parseInt(choice.id);
      }

      choicesListDisplay.appendChild(choice);
    });
  }

  choicesListDisplay.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {

      document.querySelectorAll("#choices-list li").forEach((li) => {
        li.classList.remove("selected");
      });
      
      e.target.classList.add("selected");
      chosenAnswerId = parseInt(e.target.getAttribute("id"));
      // console.log("Chosen Answer's id : ", chosenAnswerId);
      nextButtonDisplay.classList.remove("hidden");
    }
  });

  // Task 2: Grab the next button and on clicking the next button the next page should load up

  nextButtonDisplay.addEventListener("click", () => {
    scoreQuizTotal();

    index++;

    if (index < questions.length) {
      renderQuizPage(index);
    } else {
      questionContainerDisplay.classList.add("hidden");
      resultContainerDisplay.classList.remove("hidden");
      renderScoreTotal();
    }
  });

  // Task 3: Check the answer and calculate the score

  function scoreQuizTotal() {
    if (chosenAnswerId === answersId) {
      score += questions[index].marks;
    }
  }

  // Task 4: Render the total score

  function renderScoreTotal() {
    scoreDisplay.textContent = `${score} out of 6`;
  }

  // Task 5: To restart the quiz by clicking the restart button

  restartBtnDisplay.addEventListener("click", () => {
    location.reload();
  });
});

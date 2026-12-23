
// Type Sprint Java Script

console.log("TypeSPrint is RUnning!");

// Getting html element

const progressBar = document.getElementById("progress-bar");
const textDisplay = document.getElementById("text-display");
const typingInput = document.getElementById("typing-input");

const timeSelect = document.getElementById("time-select");
const levelSelect = document.getElementById("level-select");

const startButton = document.getElementById("start-btn");
const restartButton = document.getElementById("restart-btn");

const historyContainer = document.getElementById("history-container");
const clearHistoryButton = document.getElementById("clear-history-btn");

// Getting countdown element

const countdownDisplay = document.getElementById("countdown");

// Getting information elements

const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const mistakesDisplay = document.getElementById("mistakes");

// Getting improvement element

const improvementDisplay = document.getElementById("improvement");

// Getting accuracy feedback element

const accuracyFeedback = document.getElementById("accuracy-feedback");

const personalBestDisplay = document.getElementById("personal-best");

// Getting reset best button

const resetBestButton = document.getElementById("reset-best-btn");

// Creating paragraphs for different difficulty levels

const paragraphs = {
    easy: [
        "I like to learn new things everyday. Practice helps us become better at what we do.",
        "The sun rises in the east and sets in the west. Every day brings a new opportunity.",
    ],

    medium: [
        "Technology has changed the way people communicate, learn and share information around the world.",
        "Learning a new skill requires patience, regular practice and willingness to improve.",
    ],

    hard: [
        "Programming encourages logical thinking, problem solving and creativity through practical experience.",
        "Consistency and determination are important qualities when working towards challenging goals.",
    ],
};

// Function to select a random paragraph

function getRandomParagraph() {

    let selectedLevel = levelSelect.value;

    let paragraphList = paragraphs[selectedLevel];

    let randomNumber = Math.floor(Math.random() * paragraphList.length);

    return paragraphList[randomNumber];
}

// Function to display a paragraph

function displayParagraph() {

    let paragraph = getRandomParagraph();

    textDisplay.innerHTML = "";

    for (let i = 0; i < paragraph.length; i++) {

        let span = document.createElement("span");

        span.textContent = paragraph[i];

        textDisplay.appendChild(span);

    }
}

// Displaying a paragraph when the page loads

displayParagraph();

// Test variables

let timeLeft = 60;
let timer;
let testStarted = false;
let countdownTimer;
let testStartTime;

// Getting saved personal best

let personalBest = Number(localStorage.getItem("personalBest")) || 0;

personalBestDisplay.textContent = personalBest;

// Function for countdown

function startCountdown() {

    let count = 3;

    countdownDisplay.textContent = count;

    countdownTimer = setInterval(function() {

        count--;

        if (count > 0) {

            countdownDisplay.textContent = count;

        } else {

            clearInterval(countdownTimer);

            countdownDisplay.textContent = "Go!";

            startTest();

            startTimer();

        }

    }, 1000);

}

// Function to start the test

function startTest() {

    if (testStarted) {
        return;
    }

    testStarted = true;
    testStartTime = Date.now();

    startButton.disabled = true;

    timeLeft = Number(timeSelect.value);

    timerDisplay.textContent = timeLeft;
    timerDisplay.style.color = "";

    typingInput.disabled = false;

    typingInput.value = "";

    // Resetting statistics

    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100%";
    mistakesDisplay.textContent = "0";

    progressBar.style.width = "0%";

    // Resetting character colors

    let characters = textDisplay.querySelectorAll("span");

    characters.forEach(function(character) {
        character.style.color = "#777777";
    });

    // Hiding old results

    document.getElementById("result-section").style.display = "none";

    timeSelect.disabled = true;
    levelSelect.disabled = true;

    typingInput.focus();

}

// Function to finish the test

function finishTest() {

    if (!testStarted) {
        return;
    }

    clearInterval(timer);

    typingInput.disabled = true;

    timeSelect.disabled = false;
    levelSelect.disabled = false;

    testStarted = false;

    startButton.disabled = false;

    // Calculating final WPM

    let timeUsed = (Date.now() - testStartTime) / 60000;

    let typedText = typingInput.value;
    let originalText = textDisplay.textContent.trim();

    let correctCharacters = 0;

    for (let i = 0; i < typedText.length; i++) {

        if (typedText[i] === originalText[i]) {
            correctCharacters++;
        }

    }

    let wordsTyped = correctCharacters / 5;
    let currentWPM = 0;

    if (timeUsed > 0) {
        currentWPM = Math.round(wordsTyped / timeUsed);
    }

    wpmDisplay.textContent = currentWPM;

    // Checking typing accuracy and giving feedback

    let currentAccuracy = Number(accuracyDisplay.textContent.replace("%", ""));

    if (currentAccuracy >= 95) {

        accuracyFeedback.textContent = "Excellent Accuracy!";

    } else if (currentAccuracy >= 85) {

        accuracyFeedback.textContent = "Great Job!";

    } else if (currentAccuracy >= 70) {

        accuracyFeedback.textContent = "Good effort!";

    } else {

        accuracyFeedback.textContent = "Keep practising!";

    }

    let history = JSON.parse(localStorage.getItem("typingHistory")) || [];

    let previousWPM = 0;

    if (history.length > 0) {
        previousWPM = Number(history[history.length - 1].wpm);
    }

    // Calculating typing improvement

    let improvement = currentWPM - previousWPM;

    if (history.length === 0) {

        improvementDisplay.textContent = "First Test";

    } else if (improvement > 0) {

        improvementDisplay.textContent = "+" + improvement + " WPM";

    } else {

        improvementDisplay.textContent = improvement + " WPM";

    }

    // Showing final result

    document.getElementById("final-wpm").textContent = wpmDisplay.textContent;

    document.getElementById("final-accuracy").textContent =
        accuracyDisplay.textContent;

    document.getElementById("final-mistakes").textContent =
        mistakesDisplay.textContent;

    document.getElementById("result-section").style.display = "block";

    // Checking personal best

    if (currentWPM > personalBest) {

        personalBest = currentWPM;

        localStorage.setItem("personalBest", personalBest);

        personalBestDisplay.textContent = personalBest;

    }

    // Saving test result

    let newResult = {
        wpm: wpmDisplay.textContent,
        accuracy: accuracyDisplay.textContent,
        mistakes: mistakesDisplay.textContent,
        level: levelSelect.value
    };

    history.push(newResult);

    if (history.length > 10) {
        history.shift();
    }

    localStorage.setItem("typingHistory", JSON.stringify(history));

    displayHistory();

}

// Function to start the timer

function startTimer() {

    timer = setInterval(function() {

        timeLeft--;

        timerDisplay.textContent = timeLeft;

        // Showing warning when time is low

        if (timeLeft <= 10) {
            timerDisplay.style.color = "red";
        }

        if (timeLeft <= 0) {
            finishTest();
        }

    }, 1000);

}

// Start button event

startButton.addEventListener("click", function() {

    if (!testStarted) {

        startButton.disabled = true;

        startCountdown();

    }

});

// Restart button event

restartButton.addEventListener("click", function() {

    // Cancelling timer and countdown

    clearInterval(timer);
    clearInterval(countdownTimer);

    testStarted = false;

    countdownDisplay.textContent = "";

    startButton.disabled = false;

    timeLeft = Number(timeSelect.value);

    timerDisplay.textContent = timeLeft;
    timerDisplay.style.color = "";

    typingInput.value = "";

    typingInput.disabled = true;

    timeSelect.disabled = false;
    levelSelect.disabled = false;

    // Resetting statistics

    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100%";
    mistakesDisplay.textContent = "0";

    progressBar.style.width = "0%";

    improvementDisplay.textContent = "0 WPM";

    // Hiding old results

    document.getElementById("result-section").style.display = "none";

    displayParagraph();

});

// Function to check typed characters

typingInput.addEventListener("input", function() {

    // Checking if the test has started

    if (!testStarted) {
        return;
    }

    let typedText = typingInput.value;

    let originalText = textDisplay.textContent.trim();

    let characters = textDisplay.querySelectorAll("span");

    // Checking and highlighting characters

    for (let i = 0; i < characters.length; i++) {

        if (i < typedText.length) {

            if (typedText[i] === originalText[i]) {
                characters[i].style.color = "green";
            } else {
                characters[i].style.color = "red";
            }

        } else {

            characters[i].style.color = "#777777";

        }

    }

    let correctCharacters = 0;
    let wrongCharacters = 0;

    // Checking each typed character

    for (let i = 0; i < typedText.length; i++) {

        if (typedText[i] === originalText[i]) {
            correctCharacters++;
        } else {
            wrongCharacters++;
        }

    }

    // Updating mistakes

    mistakesDisplay.textContent = wrongCharacters;

    // Calculating WPM

    let timeUsed = (Date.now() - testStartTime) / 60000;

    let wordsTyped = correctCharacters / 5;

    let wpm = 0;

    if (timeUsed > 0) {
        wpm = wordsTyped / timeUsed;
    }

    wpmDisplay.textContent = Math.round(wpm);

    // Calculating accuracy

    let totalCharacters = typedText.length;

    let accuracy = 100;

    if (totalCharacters > 0) {
        accuracy = (correctCharacters / totalCharacters) * 100;
    }

    accuracyDisplay.textContent = Math.round(accuracy) + "%";

    // Updating typing progress

    let progress = Math.min((typedText.length / originalText.length) * 100, 100);

    progressBar.style.width = progress + "%";

    // Checking if the paragraph is completed

    if (typedText === originalText) {
        finishTest();
    }

});

// Changing paragraph when difficulty changes

levelSelect.addEventListener("change", function() {

    displayParagraph();

});

// Function to display typing history

function displayHistory() {

    let history = JSON.parse(localStorage.getItem("typingHistory")) || [];

    historyContainer.innerHTML = "";

    if (history.length === 0) {

        historyContainer.innerHTML = "<p>No typing history yet.</p>";

        return;

    }

    history.forEach(function(result, index) {

        let historyItem = document.createElement("div");

        historyItem.className = "history-item";

        historyItem.textContent = "Test " + (index + 1) +

            " | Level: " + (result.level || "Old Test") +
            " | WPM: " + result.wpm +
            " | Accuracy: " + result.accuracy +
            " | Mistakes: " + result.mistakes;

        historyContainer.appendChild(historyItem);

    });

}

// Displaying history when page loads

displayHistory();

// Clearing typing history

clearHistoryButton.addEventListener("click", function() {

    localStorage.removeItem("typingHistory");

    displayHistory();

});

// Resetting personal best

resetBestButton.addEventListener("click", function() {

    personalBest = 0;

    localStorage.removeItem("personalBest");

    personalBestDisplay.textContent = personalBest;

});

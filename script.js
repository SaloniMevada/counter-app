// Counter
const counterElement = document.querySelector("#count");
// Step Input
const stepInput = document.querySelector("#stepInput");
// Buttons
const incrementBtn = document.querySelector("#incrementBtn");
const decrementBtn = document.querySelector("#decrementBtn");
const resetBtn = document.querySelector("#resetBtn");
// Statistics
const highestElement = document.querySelector("#highest");
const lowestElement = document.querySelector("#lowest");
const totalIncrementElement = document.querySelector("#totalIncrement");
const totalDecrementElement = document.querySelector("#totalDecrement");
// History
const historyList = document.querySelector("#historyList");
const clearHistoryBtn = document.querySelector("#clearHistory");

let count = 0;
let highest = 0;
let lowest = 0;
let totalIncrement = 0;
let totalDecrement = 0;

let historyData = JSON.parse(localStorage.getItem("history")) || [];
let savedCounterState =
  JSON.parse(localStorage.getItem("counterState")) || {};

count = savedCounterState.count || 0;
highest = savedCounterState.highest || 0;
lowest = savedCounterState.lowest || 0;
totalIncrement = savedCounterState.totalIncrement || 0;
totalDecrement = savedCounterState.totalDecrement || 0;

updateCounterUI();
renderHistory();

function renderHistory() {
  historyData.forEach((historyItem) => {
    let historyElement = document.createElement("li");
    historyElement.textContent = historyItem;
    historyList.appendChild(historyElement);
  });
}

incrementBtn.addEventListener("click", incrementCounter);
decrementBtn.addEventListener("click", decrementCounter);
resetBtn.addEventListener("click", resetCounter);

function incrementCounter() {
  const stepValue = Number(stepInput.value);

  if (stepValue <= 0 || Number.isNaN(stepValue)) {
    alert("Enter a valid step value");
    return;
  }

  count += stepValue;

  if (highest < count) {
    highest = count;
  }

  totalIncrement += stepValue;

  updateCounterUI();

  addHistoryItem(`Increment by ${stepValue} | Count: ${count}`);

  saveCounterState();
}

function decrementCounter() {
  const stepValue = Number(stepInput.value);

  if (stepValue <= 0 || Number.isNaN(stepValue)) {
    alert("Enter a valid step value");
    return;
  }

  if (count - stepValue < 0) {
    alert("Counter cannot go below 0");
    return;
  }

  count -= stepValue;

  if (lowest > count) {
    lowest = count;
  }

  totalDecrement += stepValue;

  updateCounterUI();

  addHistoryItem(`Decrement by ${stepValue} | Count: ${count}`);

  saveCounterState();
}

function resetCounter() {
  count = 0;
  highest = 0;
  lowest = 0;
  totalIncrement = 0;
  totalDecrement = 0;

  updateCounterUI();

  addHistoryItem(`Reset | Count: ${count}`);

  saveCounterState();
}

function addHistoryItem(historyText) {
  let historyElement = document.createElement("li");
  historyElement.textContent = historyText;
  historyData.push(historyText);
  localStorage.setItem("history", JSON.stringify(historyData));
  historyList.appendChild(historyElement);
}

function updateCounterUI() {
  counterElement.innerText = count;
  highestElement.innerText = highest;
  lowestElement.innerText = lowest;
  totalIncrementElement.innerText = totalIncrement;
  totalDecrementElement.innerText = totalDecrement;
}

clearHistoryBtn.addEventListener("click", () => {
  historyData = [];
  historyList.innerHTML = "";
  localStorage.setItem("history", JSON.stringify(historyData));
});

function saveCounterState() {
  let counterData = {
    count,
    highest,
    lowest,
    totalIncrement,
    totalDecrement,
  };

  localStorage.setItem("counterState", JSON.stringify(counterData));
}
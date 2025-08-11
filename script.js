let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;

function formatTime(ms) {
  const date = new Date(ms);
  return date.toISOString().substr(11, 8) + '.' + String(ms % 1000).padStart(3, '0');
}

function updateTime() {
  const now = Date.now();
  const diff = now - startTime + elapsedTime;
  document.getElementById("display").innerText = formatTime(diff);
}

function startStop() {
  if (isRunning) return;
  startTime = Date.now();
  timerInterval = setInterval(updateTime, 10);
  isRunning = true;
}

function pauseStop() {
  if (!isRunning) return;
  clearInterval(timerInterval);
  elapsedTime += Date.now() - startTime;
  isRunning = false;
}

function resetStop() {
  clearInterval(timerInterval);
  startTime = 0;
  elapsedTime = 0;
  isRunning = false;
  document.getElementById("display").innerText = "00:00:00.000";
  document.getElementById("laps").innerHTML = "";
}

function lapTime() {
  if (!isRunning) return;
  const now = Date.now();
  const diff = now - startTime + elapsedTime;
  const lap = document.createElement("li");
  lap.textContent = `Lap ${document.getElementById("laps").children.length + 1}: ${formatTime(diff)}`;
  document.getElementById("laps").appendChild(lap);
}

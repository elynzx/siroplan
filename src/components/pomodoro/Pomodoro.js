import { renderPomodoro } from "./pomodoroView.js";
import { PomodoroStorage } from "../../services/PomodoroStorage.js";

export function initPomodoroTimer() {
  // Init DOM & storage
  const pomodoroContainer = document.getElementById("pomodoroContainer");
  renderPomodoro(pomodoroContainer);

  const storage = new PomodoroStorage();

  // DOM elements
  const modeTabs = document.querySelectorAll(
    ".pomodoro-container .timer-option p",
  );
  const timeDisplay = document.querySelector(".pomodoro-container .time");
  const statusDisplay = document.querySelector(
    ".pomodoro-container .timer-status",
  );
  const btnStart = document.getElementById("btnStartTimer");
  const btnPause = document.getElementById("btnPauseTimer");
  const btnReset = document.getElementById("btnResetTimer");
  const stars = document.querySelectorAll(
    ".pomodoro-container .timer-log-activity i",
  );
  const logCount = document.querySelector(".pomodoro-container .log-count");

  if (!modeTabs.length || !timeDisplay) return;

  // Constants & state
  const DURATIONS = {
    Pomodoro: 25 * 60,
    "Short Break": 5 * 60,
    "Long Break": 15 * 60,
  };

  let currentMode = "Pomodoro";
  let remainingTime = DURATIONS[currentMode];
  let completedPomodoros = 0;
  let timerInterval = null;

  // State persistence
  function savePomodoroState() {
    storage.save({
      currentMode,
      completedPomodoros,
      remainingTime,
    });
  }

  function loadPomodoroState() {
    const sessionData = storage.load();
    if (!sessionData) return;

    if (sessionData.currentMode && DURATIONS[sessionData.currentMode]) {
      currentMode = sessionData.currentMode;
    }
    if (typeof sessionData.completedPomodoros === "number") {
      completedPomodoros = Math.min(Math.max(sessionData.completedPomodoros, 0), 4);
    }
    if (
      sessionData.remainingTime > 0 &&
      sessionData.remainingTime <= DURATIONS[currentMode]
    ) {
      remainingTime = sessionData.remainingTime;
    } else {
      remainingTime = DURATIONS[currentMode];
    }
  }

  // Formatting & UI updates
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  }

  function updateUI() {
    const isRunning = timerInterval !== null;
    const isInitialTime = remainingTime === DURATIONS[currentMode];

    // Format Clock
    timeDisplay.textContent = formatTime(remainingTime);

    // Start/Resume button
    if (btnStart) {
      btnStart.disabled = isRunning;
      const label = !isRunning && !isInitialTime ? "Resume" : "Start";
      btnStart.innerHTML = `<i class="hn hn-play-solid"></i> ${label}`;
    }

    // Pause & Reset buttons
    if (btnPause) btnPause.disabled = !isRunning;
    if (btnReset) btnReset.disabled = isInitialTime;

    // Tabs
    modeTabs.forEach((tab) => {
      const mode = tab.textContent.trim();
      tab.classList.toggle("active", mode === currentMode);
      tab.classList.toggle("is-running", mode === currentMode && isRunning);
    });

    // Status message
    if (statusDisplay) {
      if (isRunning) {
        statusDisplay.textContent =
          currentMode === "Pomodoro" ? "Focusing with Siro..." : "Resting...";
      } else if (!isInitialTime) {
        statusDisplay.textContent = "Timer paused, press Resume";
      } else if (currentMode === "Pomodoro") {
        statusDisplay.textContent = "Ready when you are";
      } else if (currentMode === "Short Break") {
        statusDisplay.textContent = "Time for a short break!";
      } else {
        statusDisplay.textContent = "4/4 done! Enjoy a long break!";
      }
    }
  }

  function updateStars() {
    stars.forEach((star, index) => {
      star.classList.toggle("is-done", index < completedPomodoros);
    });

    if (logCount) {
      logCount.textContent = `${completedPomodoros}/4`;
    }
  }

  // Timer logic
  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function switchMode(newMode) {
    stopTimer();
    currentMode = newMode;
    remainingTime = DURATIONS[newMode];
    updateUI();
  }

  function handleTimerComplete() {
    stopTimer();

    if (currentMode === "Pomodoro") {
      completedPomodoros++;
      updateStars();
      switchMode(completedPomodoros >= 4 ? "Long Break" : "Short Break");
    } else {
      if (currentMode === "Long Break") {
        completedPomodoros = 0;
        updateStars();
      }
      switchMode("Pomodoro");
    }

    savePomodoroState();
  }

  function startTimer() {
    if (timerInterval) return;

    if (currentMode === "Pomodoro" && completedPomodoros >= 4) {
      completedPomodoros = 0;
      updateStars();
    }

    timerInterval = setInterval(() => {
      if (remainingTime > 0) {
        remainingTime--;
        timeDisplay.textContent = formatTime(remainingTime);
      } else {
        handleTimerComplete();
      }
    }, 1000);

    updateUI();
  }

  function pauseTimer() {
    stopTimer();
    updateUI();
    savePomodoroState();
  }

  function resetTimer() {
    stopTimer();
    remainingTime = DURATIONS[currentMode];
    updateUI();
    savePomodoroState();
  }

  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedMode = tab.textContent.trim();
      if (DURATIONS[selectedMode]) {
        switchMode(selectedMode);
      }
    });
  });

  if (btnStart) btnStart.addEventListener("click", startTimer);
  if (btnPause) btnPause.addEventListener("click", pauseTimer);
  if (btnReset) btnReset.addEventListener("click", resetTimer);

  window.addEventListener("beforeunload", savePomodoroState);

  loadPomodoroState();
  updateStars();
  updateUI();
}

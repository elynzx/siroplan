export function renderPomodoro(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="pomodoro-header">
      <h3 class="pomodoro-title">Siro Focus Space</h3>
      <p class="pomodoro-tag">Mindful Flow</p>
    </div>

    <div class="timer-container">
      <div class="timer-option" role="tablist" aria-label="Timer modes">
        <p class="active">Pomodoro</p>
        <p>Short Break</p>
        <p>Long Break</p>
      </div>

      <div class="timer-centerpiece">
        <div class="pomodoro-mascot">
          <img src="./src/assets/siro-blinking-1.png" alt="Siro Focus Buddy" class="frame-1">
          <img src="./src/assets/siro-blinking-2.png" alt="Siro Focus Buddy" class="frame-2">
        </div>
        <div class="timer-display">
          <p class="time"></p>
          <p class="timer-status">Ready when you are</p>
        </div>
      </div>

      <div class="timer-footer">
        <div class="timer-footer-actions">
          <button id="btnStartTimer" type="button" class="btn btn-primary btn-timer">
            <i class="hn hn-play-solid"></i>Start
          </button>
          <button id="btnPauseTimer" type="button" class="btn btn-secondary btn-timer">
            <i class="hn hn-pause-solid"></i>Pause
          </button>
          <button id="btnResetTimer" type="button" class="btn btn-small btn-timer-reset" aria-label="Reset timer">
            <i class="hn hn-refresh-solid"></i>
          </button>
        </div>
        <div class="timer-footer-log">
          <p class="log-label">Today : </p>
          <div class="timer-log-activity">
            <i class="hn hn-star-solid"></i>
            <i class="hn hn-star-solid"></i>
            <i class="hn hn-star-solid"></i>
            <i class="hn hn-star-solid"></i>
          </div>
          <p class="log-count"></p>
        </div>
      </div>
    </div>
  `;
}
export function createDashboardHTML() {
  return `
    <div class="dashboard-container">
      <header class="dashboard-header">
        <div class="dashboard-brand">
          <div class="brand-text">
            <h1 class="title">Workspace Overview</h1>
            <p class="subtitle">Track your overall progress and jump right into your active boards.</p>
          </div>
          <div class="header-progress-group">
            <div class="siro-pointing-container">
              <img src="./src/assets/siro-pointing-1.png" alt="Siro pointing" class="frame-1">
              <img src="./src/assets/siro-pointing-2.png" alt="Siro pointing" class="frame-2">
            </div>
            <div class="progress-bar">
              <div class="siro-speech-bubble">
                <i class="bx bx-calendar-star"></i>
                <span class="progress-label" id="dashboardProgressLabel">Keep it up! You got this!</span>
              </div>
              <div class="progress-bar-container">
                <div class="progress-bar-fill" id="dashboardProgressFill"></div>
                <span class="progress-text" id="dashboardProgressText">0/0 tasks done</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section class="dashboard-body-section">
        <div id="dashboardStatsSection" class="dashboard-stats-section"></div>

        <div class="dashboard-overview-section">
          <div class="dashboard-panel" id="dashboardRecentProjects">
            <div class="dashboard-panel-header">
              <span class="status-dot status-dot-accent"></span>
              <h2>Projects Summary</h2>
            </div>
            <div class="dashboard-projects-list" id="dashboardProjectsList"></div>
          </div>

          <div class="dashboard-panel" id="dashboardUpcomingTasks">
            <div class="dashboard-panel-header">
              <span class="status-dot status-dot-inprogress"></span>
              <h2>Tasks by Kanban Status</h2>
            </div>
            <div class="dashboard-status-list" id="dashboardStatusList"></div>
          </div>
        </div>
      </section>
    </div>
  `;
}

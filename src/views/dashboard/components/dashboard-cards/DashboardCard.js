export function createDashboardStatsHTML(stats) {
  return `
    <div class="dashboard-stats-grid">
      <article class="stat-card">
        <div class="stat-card-top">
          <span class="stat-label">Total Projects</span>
          <span class="stat-icon-box"><i class="hn hn-sparkles"></i></span>
        </div>
        <p class="stat-value" id="statTotalProjects">${stats.totalProjects}</p>
      </article>

      <article class="stat-card">
        <div class="stat-card-top">
          <span class="stat-label">Total Tasks</span>
          <span class="stat-icon-box"><i class="hn hn-box-heart-solid"></i></span>
        </div>
        <p class="stat-value" id="statTotalTasks">${stats.totalTasks}</p>
      </article>

      <article class="stat-card">
        <div class="stat-card-top">
          <span class="stat-label">In Progress</span>
          <span class="stat-icon-box"><i class="hn hn-play-solid"></i></span>
        </div>
        <p class="stat-value" id="statInProgressTasks">${stats.inProgressTasks}</p>
      </article>

      <article class="stat-card">
        <div class="stat-card-top">
          <span class="stat-label">Completed</span>
          <span class="stat-icon-box"><i class="hn hn-check-solid"></i></span>
        </div>
        <p class="stat-value" id="statCompletedTasks">${stats.completedTasks}</p>
      </article>
    </div>
  `;
}

export function createDashboardProjectItemHTML(project, doneCount, totalCount) {
  const percent =
    totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return `
    <div class="dashboard-project-row" data-project-id="${project.id}" title="Click to open project in Kanban Board">
      <div class="dashboard-project-info">
        <span class="dashboard-project-title">${project.title}</span>
        <span class="dashboard-project-count">${doneCount}/${totalCount} done (${percent}%)</span>
      </div>
      <div class="dashboard-mini-track">
        <div class="dashboard-mini-fill" style="width: ${percent}%;"></div>
      </div>
    </div>
  `;
}

export function createDashboardStatusItemHTML(statusLabel, count, totalTasks) {
  const dotClassMap = {
    "To Do": "dot-todo",
    "In Progress": "dot-inprogress",
    "In Review": "dot-inreview",
    Done: "dot-done",
  };
  const dotClass = dotClassMap[statusLabel] || "dot-todo";
  const percent = totalTasks > 0 ? Math.round((count / totalTasks) * 100) : 0;

  return `
    <div class="dashboard-status-row">
      <div class="dashboard-status-left">
        <span class="project-status-dot ${dotClass}"></span>
        <span class="dashboard-status-name">${statusLabel}</span>
      </div>
      <div class="dashboard-status-right">
        <div class="dashboard-status-bar">
          <div class="dashboard-status-bar-fill ${dotClass}" style="width: ${percent}%;"></div>
        </div>
        <span class="tasks-count-badge">${count}</span>
      </div>
    </div>
  `;
}

export function renderDashboardStats(container, stats) {
  if (!container) return;
  container.innerHTML = createDashboardStatsHTML(stats);
}

export function renderDashboardProjectsList(
  container,
  projects,
  getCountsByProject,
  onSelectProject,
) {
  if (!container) return;

  if (projects.length === 0) {
    container.innerHTML = `
      <div class="empty-state-cozy">
        <i class="hn hn-heart-solid"></i>
        <p>No projects created yet</p>
      </div>
    `;
    return;
  }

  let html = "";
  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];
    const counts = getCountsByProject(project.id);
    html += createDashboardProjectItemHTML(
      project,
      counts.doneCount,
      counts.totalCount,
    );
  }
  container.innerHTML = html;

  container.querySelectorAll(".dashboard-project-row").forEach((row) => {
    row.addEventListener("click", function () {
      const projectId = row.getAttribute("data-project-id");
      if (typeof onSelectProject === "function") {
        onSelectProject(projectId);
      }
    });
  });
}

export function renderDashboardStatusList(container, statusTotals, totalTasks) {
  if (!container) return;

  const statuses = ["To Do", "In Progress", "In Review", "Done"];
  let html = "";

  for (let i = 0; i < statuses.length; i++) {
    const statusName = statuses[i];
    html += createDashboardStatusItemHTML(
      statusName,
      statusTotals[statusName] || 0,
      totalTasks,
    );
  }

  container.innerHTML = html;
}

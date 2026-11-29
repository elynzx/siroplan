import { createDashboardHTML } from "./DashboardView.js";
import {
  renderDashboardStats,
  renderDashboardProjectsList,
  renderDashboardStatusList,
} from "./components/dashboard-cards/DashboardCard.js";

export function initDashboardView(
  container,
  projectManager,
  taskManager,
  onSelectProject,
) {
  if (!container) return;

  container.innerHTML = createDashboardHTML();

  const projects = projectManager.getAllProjects();
  const tasks = taskManager.getAllTasks();

  let inProgressCount = 0;
  let completedCount = 0;

  const statusTotals = {
    "To Do": 0,
    "In Progress": 0,
    "In Review": 0,
    Done: 0,
  };

  for (let i = 0; i < tasks.length; i++) {
    const taskStatus = tasks[i].status;

    if (statusTotals[taskStatus] !== undefined) {
      statusTotals[taskStatus]++;
    }

    if (taskStatus === "In Progress") {
      inProgressCount++;
    } else if (taskStatus === "Done") {
      completedCount++;
    }
  }

  const totalCount = tasks.length;
  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const progressFill = document.getElementById("dashboardProgressFill");
  const progressText = document.getElementById("dashboardProgressText");
  const progressLabel = document.getElementById("dashboardProgressLabel");

  if (progressFill) progressFill.style.width = `${percentage}%`;
  if (progressText) {
    progressText.textContent = `${completedCount}/${totalCount} tasks done`;
  }
  if (progressLabel) {
    if (totalCount === 0) {
      progressLabel.textContent = "Let's add our first little goal!";
    } else if (percentage === 100) {
      progressLabel.textContent = "Purr-fect! All tasks done!";
    } else if (percentage >= 50) {
      progressLabel.textContent = "Keep it up! Almost there!";
    } else {
      progressLabel.textContent = "Keep it up! You got this!";
    }
  }

  const statsSection = document.getElementById("dashboardStatsSection");
  renderDashboardStats(statsSection, {
    totalProjects: projects.length,
    totalTasks: tasks.length,
    inProgressTasks: inProgressCount,
    completedTasks: completedCount,
  });

  const projectsListEl = document.getElementById("dashboardProjectsList");
  renderDashboardProjectsList(
    projectsListEl,
    projects,
    function (projectId) {
      const projectTasks = taskManager.getTasksWithProject(projectId);
      let doneCount = 0;

      for (let i = 0; i < projectTasks.length; i++) {
        if (projectTasks[i].status === "Done") {
          doneCount++;
        }
      }

      return {
        doneCount,
        totalCount: projectTasks.length,
      };
    },
    function (projectId) {
      projectManager.setActiveProject(projectId);
      if (typeof onSelectProject === "function") {
        onSelectProject(projectId);
      }
    },
  );

  const statusListEl = document.getElementById("dashboardStatusList");
  renderDashboardStatusList(statusListEl, statusTotals, tasks.length);
}

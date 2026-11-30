import { TaskManager } from "./services/TaskManager.js";
import { ProjectManager } from "./services/ProjectManager.js";
import { ThemeManager } from "./services/ThemeManager.js";
import {
  startSplashScreen,
  finishSplashScreen,
} from "./components/splash/SplashScreen.js";
import {
  initSidebar,
  setActiveSidebarView,
} from "./components/sidebar/Sidebar.js";
import { initPomodoroTimer } from "./components/pomodoro/Pomodoro.js";
import { initThemeSettings } from "./components/theme/Theme.js";
import { initDashboardView } from "./views/dashboard/Dashboard.js";
import { initProjectsView } from "./views/projects/Projects.js";
import { initKanbanView } from "./views/kanban/Kanban.js";
import {
  showApiNotification,
  SERVER_SLEEP_MESSAGE,
} from "./services/apiNotification.js";

// Retries initial data loading every 3s until the backend server is awake
async function waitForServerAndLoadData(projectManager, taskManager) {
  let serverIsAwake = false;

  while (!serverIsAwake) {
    try {
      await Promise.all([
        projectManager.fetchProjects(),
        taskManager.fetchTasks(),
      ]);
      serverIsAwake = true;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}

document.addEventListener("DOMContentLoaded", async function () {
  const splashState = startSplashScreen();

  const taskManager = new TaskManager();
  const projectManager = new ProjectManager();
  const themeManager = new ThemeManager();

  themeManager.loadFromLocalStorage();

  // Keep the splash screen active until projects and tasks are loaded from the API
  await waitForServerAndLoadData(projectManager, taskManager);

  const mainContent = document.getElementById("mainContent");
  let currentView = "dashboard";

  function showView(viewName) {
    if (!mainContent) {
      return;
    }

    currentView = viewName;
    setActiveSidebarView(viewName);

    switch (viewName) {
      case "projects":
        initProjectsView(
          mainContent,
          projectManager,
          taskManager,
          function () {
            showView("kanban");
          },
        );
        break;

      case "kanban":
        initKanbanView(mainContent, taskManager, projectManager);
        break;

      case "dashboard":
      default:
        initDashboardView(
          mainContent,
          projectManager,
          taskManager,
          function () {
            showView("kanban");
          },
        );
        break;
    }
  }

  // Silently syncs data on navigation or tab focus, and warns if the server went back to sleep
  async function refreshDataInBackground() {
    const isModalOpen =
      document.getElementById("projectModal") ||
      document.getElementById("taskModal") ||
      document.getElementById("themeModal");

    if (isModalOpen) {
      return;
    }

    // Show top banner if the background request takes longer than 2.5s (sleeping server)
    const slowWakeTimer = setTimeout(() => {
      showApiNotification(SERVER_SLEEP_MESSAGE);
    }, 2500);

    try {
      await Promise.all([
        projectManager.fetchProjects(),
        taskManager.fetchTasks(),
      ]);
      clearTimeout(slowWakeTimer);
      showView(currentView);
    } catch {
      clearTimeout(slowWakeTimer);
    }
  }

  initSidebar(function (targetView, event) {
    if (event) {
      event.preventDefault();
    }
    showView(targetView);
    refreshDataInBackground();
  });

  initPomodoroTimer();
  initThemeSettings(themeManager);

  showView("dashboard");
  await finishSplashScreen(splashState);

  // Re-fetch data when returning from an external tool (Postman)
  window.addEventListener("focus", refreshDataInBackground);
});

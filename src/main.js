import { TaskManager } from "./services/TaskManager.js";
import { ProjectManager } from "./services/ProjectManager.js";
import { ThemeManager } from "./services/ThemeManager.js";
import { initSplashScreen } from "./components/splash/SplashScreen.js";
import {
  initSidebar,
  setActiveSidebarView,
} from "./components/sidebar/Sidebar.js";
import { initPomodoroTimer } from "./components/pomodoro/Pomodoro.js";
import { initThemeSettings } from "./components/theme/Theme.js";
import { initProjectsView } from "./views/projects/Projects.js";
import { initDashboardView } from "./views/dashboard/Dashboard.js";
import { initKanbanView } from "./views/kanban/Kanban.js";

document.addEventListener("DOMContentLoaded", async function () {
  initSplashScreen();

  const taskManager = new TaskManager();
  const projectManager = new ProjectManager();
  const themeManager = new ThemeManager();

  themeManager.loadFromLocalStorage();
  await Promise.all([projectManager.fetchProjects(), taskManager.fetchTasks()]);

  const mainContent = document.getElementById("mainContent");

  function showView(viewName) {
    if (!mainContent) {
      return;
    }

    setActiveSidebarView(viewName);

    switch (viewName) {
      case "projects":
        initProjectsView(mainContent, projectManager, taskManager, function () {
          showView("kanban");
        });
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

  initSidebar(function (targetView, event) {
    if (event) {
      event.preventDefault();
    }
    showView(targetView);
  });

  initPomodoroTimer();
  initThemeSettings(themeManager);

  showView("kanban");
});

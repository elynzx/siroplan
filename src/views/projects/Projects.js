import { createProjectsHTML } from "./ProjectsView.js";
import { renderProjectCards } from "./components/project-card/ProjectCard.js";
import { renderProjectModal } from "../kanban/components/project-modal/ProjectModal.js";

export function initProjectsView(
  container,
  projectManager,
  taskManager,
  onOpenBoard,
) {
  if (!container) return;

  container.innerHTML = createProjectsHTML();

  const gridContainer = document.getElementById("projectsGridContainer");
  const searchInput = document.getElementById("projectSearchInput");
  const filterTabs = document.querySelectorAll(
    ".projects-view-container .filter-tab",
  );
  const btnNewProject = document.getElementById("btnCreateProjectView");

  let activeFilter = "all";
  let searchQuery = "";

  function getProjectStats(projectId) {
    const projectTasks = taskManager.getTasksWithProject(projectId);
    const totalCount = projectTasks.length;
    let doneCount = 0;

    for (let i = 0; i < projectTasks.length; i++) {
      if (projectTasks[i].status === "Done") {
        doneCount++;
      }
    }

    const remainingCount = totalCount - doneCount;
    const percentage =
      totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

    let statusLabel = "Empty";
    if (totalCount > 0 && doneCount === totalCount) {
      statusLabel = "Completed";
    } else if (totalCount > 0) {
      statusLabel = "In Progress";
    }

    return {
      totalCount,
      doneCount,
      remainingCount,
      percentage,
      statusLabel,
    };
  }

  function updateCards() {
    const projects = projectManager.getAllProjects();
    const visibleItems = [];

    for (let i = 0; i < projects.length; i++) {
      const project = projects[i];
      const stats = getProjectStats(project.id);

      const matchesSearch =
        searchQuery === "" ||
        String(project.title).toLowerCase().includes(searchQuery.toLowerCase());

      let matchesFilter = true;
      if (activeFilter === "active") {
        matchesFilter = stats.remainingCount > 0;
      } else if (activeFilter === "completed") {
        matchesFilter = stats.totalCount > 0 && stats.remainingCount === 0;
      }

      if (matchesSearch && matchesFilter) {
        visibleItems.push({ project, stats });
      }
    }

    renderProjectCards(
      gridContainer,
      visibleItems,
      function (projectId) {
        projectManager.setActiveProject(projectId);
        if (typeof onOpenBoard === "function") {
          onOpenBoard(projectId);
        }
      },
      async function (projectId) {
        try {
          await projectManager.deleteProject(projectId);
          taskManager.taskList = taskManager.taskList.filter(
            (task) => String(task.project) !== String(projectId),
          );
          updateCards();
        } catch (error) {
          console.error(error);
          updateCards();
        }
      },
      function (projectId) {
        const projectToEdit = projectManager.getProjectById(projectId);
        if (!projectToEdit) return;
        projectManager._onSelectProject = function () {
          updateCards();
        };
        renderProjectModal(projectManager, projectToEdit, taskManager);
      },
    );
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchQuery = searchInput.value.trim();
      updateCards();
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeFilter = tab.getAttribute("data-filter") || "all";
      updateCards();
    });
  });

  if (btnNewProject) {
    btnNewProject.addEventListener("click", function () {
      projectManager._onSelectProject = function () {
        updateCards();
      };
      renderProjectModal(projectManager, null, taskManager);
    });
  }

  updateCards();
}

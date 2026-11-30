import { createKanbanHTML } from "./KanbanView.js";
import { createTaskCardHTML } from "./components/task-card/TaskCard.js";
import { renderProgressBar } from "./components/progress-bar/ProgressBar.js";
import { renderProjectTabs } from "./components/project-tabs/ProjectTabs.js";
import { renderProjectModal } from "./components/project-modal/ProjectModal.js";
import { renderTaskModal } from "./components/task-modal/TaskModal.js";

export function renderKanbanView(taskManager, projectManager) {
  const todoContainer = document.getElementById("tasks-todo-container");
  const inprogressContainer = document.getElementById(
    "tasks-inprogress-container",
  );
  const inreviewContainer = document.getElementById("tasks-inreview-container");
  const doneContainer = document.getElementById("tasks-done-container");

  if (
    !todoContainer ||
    !inprogressContainer ||
    !inreviewContainer ||
    !doneContainer
  ) {
    return;
  }

  const activeProjectId =
    projectManager && typeof projectManager.getActiveProject === "function"
      ? projectManager.getActiveProject()
      : "all";

  const visibleTasks =
    activeProjectId === "all"
      ? taskManager.getAllTasks()
      : taskManager.getTasksWithProject(activeProjectId);

  const emptyTaskHTML = `
    <div class="empty-state-cozy">
      <i class="hn hn-heart-solid"></i>
      <p>Nothing here yet</p>
    </div>
  `;

  todoContainer.innerHTML = emptyTaskHTML;
  inprogressContainer.innerHTML = emptyTaskHTML;
  inreviewContainer.innerHTML = emptyTaskHTML;
  doneContainer.innerHTML = emptyTaskHTML;

  let todoCount = 0;
  let inprogressCount = 0;
  let inreviewCount = 0;
  let doneCount = 0;

  visibleTasks.forEach((task) => {
    const cardHTML = createTaskCardHTML(task, projectManager);

    if (task.status === "To Do") {
      if (todoCount === 0) todoContainer.innerHTML = "";
      todoContainer.innerHTML += cardHTML;
      todoCount++;
    } else if (task.status === "In Progress") {
      if (inprogressCount === 0) inprogressContainer.innerHTML = "";
      inprogressContainer.innerHTML += cardHTML;
      inprogressCount++;
    } else if (task.status === "In Review") {
      if (inreviewCount === 0) inreviewContainer.innerHTML = "";
      inreviewContainer.innerHTML += cardHTML;
      inreviewCount++;
    } else if (task.status === "Done") {
      if (doneCount === 0) doneContainer.innerHTML = "";
      doneContainer.innerHTML += cardHTML;
      doneCount++;
    }
  });

  const todoBadge = document.querySelector("#column-todo .tasks-count-badge");
  const inprogressBadge = document.querySelector(
    "#column-inprogress .tasks-count-badge",
  );
  const inreviewBadge = document.querySelector(
    "#column-inreview .tasks-count-badge",
  );
  const doneBadge = document.querySelector("#column-done .tasks-count-badge");

  if (todoBadge) todoBadge.textContent = String(todoCount);
  if (inprogressBadge) inprogressBadge.textContent = String(inprogressCount);
  if (inreviewBadge) inreviewBadge.textContent = String(inreviewCount);
  if (doneBadge) doneBadge.textContent = String(doneCount);

  renderProgressBar(taskManager, projectManager);

  document.querySelectorAll(".btn-complete-task").forEach((btn) => {
    btn.addEventListener("click", async (event) => {
      event.stopPropagation();
      if (btn.disabled) return;
      btn.disabled = true;

      const card = btn.closest(".task-card-item");
      if (card) card.style.opacity = "0.6";

      const taskId = event.currentTarget.dataset.id;
      try {
        await taskManager.updateTaskStatus(taskId, "Done");
        renderKanbanView(taskManager, projectManager);
      } catch (error) {
        console.error(error);
        btn.disabled = false;
        if (card) card.style.opacity = "1";
      }
    });
  });

  document.querySelectorAll(".btn-delete-task").forEach((btn) => {
    btn.addEventListener("click", async (event) => {
      event.stopPropagation();
      if (btn.disabled) return;
      btn.disabled = true;

      const card = btn.closest(".task-card-item");
      if (card) {
        card.style.opacity = "0.5";
        card.style.pointerEvents = "none";
      }

      const taskId = event.currentTarget.dataset.id;
      try {
        await taskManager.deleteTask(taskId);
        renderKanbanView(taskManager, projectManager);
      } catch (error) {
        console.error(error);
        btn.disabled = false;
        if (card) {
          card.style.opacity = "1";
          card.style.pointerEvents = "auto";
        }
      }
    });
  });

  document.querySelectorAll(".btn-expand-subtasks").forEach((toggleBtn) => {
    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const wrapper = toggleBtn.closest(".task-subtasks-wrapper");
      if (!wrapper) return;
      const isOpen = wrapper.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  document.querySelectorAll(".checklist-item").forEach((item) => {
    item.addEventListener("click", async (event) => {
      event.stopPropagation();
      const currentItem = event.currentTarget;
      const { taskId, subtaskId } = currentItem.dataset;
      try {
        const updated = await taskManager.toggleSubtask(taskId, subtaskId);
        if (updated) {
          currentItem.classList.toggle("checked", Boolean(updated.completed));
        }
      } catch (error) {
        console.error(error);
      }
    });
  });

  document.querySelectorAll(".task-card-item").forEach((card) => {
    card.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", card.dataset.id);
      event.dataTransfer.effectAllowed = "move";
      card.classList.add("is-dragging");
    });

    card.addEventListener("dragend", () => {
      card.classList.remove("is-dragging");
      document.querySelectorAll(".kanban-column").forEach((col) => {
        col.classList.remove("is-drag-over");
      });
    });

    card.addEventListener("click", (event) => {
      if (
        event.target.closest(".btn-complete-task") ||
        event.target.closest(".btn-delete-task") ||
        event.target.closest(".btn-expand-subtasks") ||
        event.target.closest(".checklist-item")
      ) {
        return;
      }

      const taskId = event.currentTarget.dataset.id;
      const taskToEdit = taskManager.getTaskById(taskId);

      if (taskToEdit) {
        renderTaskModal(taskManager, projectManager, taskToEdit);
      }
    });
  });

  document.querySelectorAll(".kanban-column").forEach((column) => {
    column.ondragover = (event) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      column.classList.add("is-drag-over");
    };

    column.ondragleave = (event) => {
      if (!column.contains(event.relatedTarget)) {
        column.classList.remove("is-drag-over");
      }
    };

    column.ondrop = async (event) => {
      event.preventDefault();
      column.classList.remove("is-drag-over");

      const draggedTaskId = event.dataTransfer.getData("text/plain");
      const newStatus = column.dataset.status;

      if (draggedTaskId && newStatus) {
        try {
          await taskManager.updateTaskStatus(draggedTaskId, newStatus);
          renderKanbanView(taskManager, projectManager);
        } catch (error) {
          console.error(error);
        }
      }
    };
  });
}

export function initKanbanView(container, taskManager, projectManager) {
  if (!container) return;

  container.innerHTML = createKanbanHTML();

  const btnProject = document.getElementById("btnProject");
  const btnTask = document.getElementById("btnTask");
  const btnTaskMobile = document.getElementById("btnTaskMobile");

  if (btnProject) {
    btnProject.addEventListener("click", () => {
      renderProjectModal(projectManager, null, taskManager);
    });
  }

  const openNewTaskModal = () => {
    renderTaskModal(taskManager, projectManager);
  };

  if (btnTask) {
    btnTask.addEventListener("click", openNewTaskModal);
  }

  if (btnTaskMobile) {
    btnTaskMobile.addEventListener("click", openNewTaskModal);
  }

  renderProjectTabs(projectManager, () => {
    renderKanbanView(taskManager, projectManager);
  });

  renderKanbanView(taskManager, projectManager);
}

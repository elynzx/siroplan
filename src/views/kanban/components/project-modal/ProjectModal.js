import { renderProjectTabs } from "../project-tabs/ProjectTabs.js";
import { renderKanbanView } from "../../Kanban.js";

function createProjectModalHTML() {
  return `
    <div class="modal-overlay">
      <article class="modal-card modal-project">
        <button
          type="button"
          id="closeProject"
          class="btn btn-small modal-close-btn"
          aria-label="Close modal"
        >
          <i class="hn hn-times-solid"></i>
        </button>
        <header class="modal-header">
          <h2 class="title">Create a new project</h2>
          <p class="subtitle">Give your next lovely idea a little home.</p>
        </header>
        <form id="formModalProject" class="modal-form">
          <div class="form-group">
            <label for="project-name">Project Name</label>
            <input
              type="text"
              id="project-name"
              placeholder="Web app project"
              required
              autocomplete="off"
            />
          </div>
          <footer class="modal-footer">
            <button
              type="button"
              id="closeProjectCancel"
              class="btn btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" class="btn btn-primary btn-submit">
              <i class="hn hn-plus-solid"></i> Create Project
            </button>
          </footer>
        </form>
      </article>
    </div>
  `;
}

export function renderProjectModal(
  projectManager,
  projectToEdit = null,
  taskManager = null,
) {
  if (!projectManager) {
    return;
  }

  const existingModal = document.getElementById("projectModal");
  if (existingModal) {
    existingModal.remove();
  }

  const modalContainer = document.createElement("div");
  modalContainer.id = "projectModal";

  modalContainer.innerHTML = createProjectModalHTML();
  document.body.appendChild(modalContainer);

  const projectInput = document.getElementById("project-name");

  if (projectToEdit) {
    const modalTitle = document.querySelector("#projectModal .title");
    if (modalTitle) {
      modalTitle.textContent = "Edit project";
    }

    const modalSubtitle = document.querySelector("#projectModal .subtitle");
    if (modalSubtitle) {
      modalSubtitle.textContent = "Update your project's name.";
    }

    const submitBtn = document.querySelector("#formModalProject .btn-submit");
    if (submitBtn) {
      submitBtn.innerHTML = '<i class="hn hn-check-solid"></i> Save Changes';
    }

    if (projectInput) {
      projectInput.value = projectToEdit.title;
    }
  }

  if (projectInput) {
    projectInput.focus();
  }

  const closeModal = () => modalContainer.remove();

  const closeBtn = document.getElementById("closeProject");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  const cancelBtn = document.getElementById("closeProjectCancel");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", closeModal);
  }

  const form = document.getElementById("formModalProject");
  if (!form) {
    return;
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const projectName = projectInput ? projectInput.value.trim() : "";
    if (!projectName) return;

    const submitBtn = form.querySelector(".btn-submit");
    if (submitBtn && submitBtn.disabled) return;

    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = projectToEdit ? "Saving" : "Creating";
    }

    try {
      if (projectToEdit) {
        await projectManager.updateProject(projectToEdit.id, projectName);
      } else {
        await projectManager.addProject(projectName);
      }

      if (document.querySelector(".tabs-wrapper")) {
        renderProjectTabs(
          projectManager,
          projectManager._onSelectProject || null,
        );
      }

      if (typeof projectManager._onSelectProject === "function") {
        projectManager._onSelectProject(projectManager.getActiveProject());
      } else if (taskManager && document.querySelector(".board-container")) {
        renderKanbanView(taskManager, projectManager);
      }

      closeModal();
    } catch (error) {
      console.error(error);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    }
  });
}

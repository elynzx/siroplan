export function createProjectCardHTML(project, stats) {
  let dotClass = "dot-todo";
  if (stats.statusLabel === "Completed") {
    dotClass = "dot-done";
  } else if (stats.statusLabel === "In Progress") {
    dotClass = "dot-inprogress";
  }

  return `
    <article class="project-card" data-project-id="${project.id}">
      <header class="project-card-header">
        <span class="project-status-badge">
          <span class="project-status-dot ${dotClass}"></span>
          ${stats.statusLabel}
        </span>
        <div class="project-card-actions">
          <button
            type="button"
            class="btn btn-small project-edit-btn"
            data-edit-id="${project.id}"
            title="Rename project"
            aria-label="Rename project"
          >
            <i class="bx bxs-pencil"></i>
          </button>
          <button
            type="button"
            class="btn btn-small project-delete-btn"
            data-delete-id="${project.id}"
            title="Delete project"
            aria-label="Delete project"
          >
            <i class="hn hn-trash-alt-solid"></i>
          </button>
        </div>
      </header>

      <div class="project-card-body">
        <h3 class="project-card-title">${project.title}</h3>
        <div class="project-progress-meta">
          <span>Progress</span>
          <span>${stats.doneCount}/${stats.totalCount} tasks done (${stats.percentage}%)</span>
        </div>
        <div class="project-progress-bar">
          <div class="project-progress-fill" style="width: ${stats.percentage}%;"></div>
        </div>
      </div>

      <footer class="project-card-footer">
        <span class="project-remaining-text">
          <i class="hn hn-star-solid"></i>
          ${stats.remainingCount} ${stats.remainingCount === 1 ? "task" : "tasks"} remaining
        </span>
        <button
          type="button"
          class="btn btn-secondary project-open-btn"
          data-open-id="${project.id}"
        >
          Open Board
        </button>
      </footer>
    </article>
  `;
}

export function createProjectsEmptyHTML() {
  return `
    <div class="projects-empty-state">
      <i class="hn hn-heart-solid"></i>
      <p>No projects match your current filter.</p>
    </div>
  `;
}

export function renderProjectCards(
  container,
  items,
  onOpenBoard,
  onDeleteProject,
  onEditProject,
) {
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = createProjectsEmptyHTML();
    return;
  }

  let html = "";
  for (let i = 0; i < items.length; i++) {
    html += createProjectCardHTML(items[i].project, items[i].stats);
  }
  container.innerHTML = html;

  container.querySelectorAll(".project-open-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const projectId = btn.getAttribute("data-open-id");
      if (typeof onOpenBoard === "function") {
        onOpenBoard(projectId);
      }
    });
  });

  container.querySelectorAll(".project-edit-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const projectId = btn.getAttribute("data-edit-id");
      if (typeof onEditProject === "function") {
        onEditProject(projectId);
      }
    });
  });

  container.querySelectorAll(".project-delete-btn").forEach((btn) => {
    btn.addEventListener("click", async (event) => {
      event.stopPropagation();
      if (btn.disabled) return;

      btn.disabled = true;
      const card = btn.closest(".project-card");
      if (card) {
        card.style.opacity = "0.5";
        card.style.pointerEvents = "none";
      }

      const projectId = btn.getAttribute("data-delete-id");
      if (typeof onDeleteProject === "function") {
        await onDeleteProject(projectId);
      }
    });
  });
}

export function createProjectsHTML() {
  return `
    <div class="projects-view-container">
      <header class="projects-header">
        <div class="projects-brand">
          <div class="brand-text">
            <h1 class="title">Projects Directory</h1>
            <p class="subtitle">Manage your boards, track progress, or clean up finished workspaces.</p>
          </div>
          <button type="button" id="btnCreateProjectView" class="btn btn-primary">
            <i class="hn hn-plus-solid"></i> New Project
          </button>
        </div>
      </header>

      <section class="projects-board-section">
        <div class="projects-filter-bar">
          <div class="project-search-wrapper">
            <i class="bx bx-search"></i>
            <input
              type="text"
              id="projectSearchInput"
              class="project-search-input"
              placeholder="Search project by name..."
              aria-label="Search projects"
              autocomplete="off"
            >
          </div>
          <div class="project-filter-tabs">
            <button type="button" class="filter-tab active" data-filter="all">All Projects</button>
            <button type="button" class="filter-tab" data-filter="active">In Progress</button>
            <button type="button" class="filter-tab" data-filter="completed">Completed</button>
          </div>
        </div>

        <div class="projects-grid" id="projectsGridContainer"></div>
      </section>
    </div>
  `;
}

export function createKanbanHTML() {
  return `
    <div class="board-container">
      <header class="board-header">
        <div class="board-brand">
          <div class="brand-text">
            <h1 class="title">Siro Plan - Project management</h1>
            <p class="subtitle">A little list for a lovely, productive day.</p>
          </div>
          <div class="header-progress-group">
            <div class="siro-pointing-container">
              <img src="./src/assets/siro-pointing-1.png" alt="Siro pointing" class="frame-1">
              <img src="./src/assets/siro-pointing-2.png" alt="Siro pointing" class="frame-2">
            </div>
            <div class="progress-bar">
              <div class="siro-speech-bubble">
                <i class="bx bx-calendar-star"></i>
                <span class="progress-label">Keep it up! You got this!</span>
              </div>
              <div class="progress-bar-container">
                <div class="progress-bar-fill"></div>
                <span class="progress-text">0/0 tasks done</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div class="projects-container">
        <section class="projects-section">
          <div class="projects-tabs-bar">
            <div class="tabs-wrapper"></div>
            <button type="button" id="btnProject" class="btn btn-small btn-add-project" title="Create new project" aria-label="Create new project">
              <i class="hn hn-plus-solid"></i>
            </button>
          </div>
          <button type="button" id="btnTask" class="btn btn-primary btn-task">
            <i class="hn hn-plus-solid"></i> New Task
          </button>
        </section>

        <section class="kanban-section">
          <div class="kanban-mobile-toolbar">
            <button type="button" id="btnTaskMobile" class="btn btn-primary btn-task-mobile">
              <i class="hn hn-plus-solid"></i> New Task
            </button>
          </div>
          <div class="kanban-board-layout">
            <div class="kanban-column" id="column-todo" data-status="To Do">
              <div class="column-header status-todo">
                <span class="status-dot"></span>
                <h3>To Do</h3>
                <span class="tasks-count-badge"></span>
              </div>
              <div class="cards-dropzone" id="tasks-todo-container"></div>
            </div>

            <div class="kanban-column" id="column-inprogress" data-status="In Progress">
              <div class="column-header status-inprogress">
                <span class="status-dot"></span>
                <h3>In Progress</h3>
                <span class="tasks-count-badge"></span>
              </div>
              <div class="cards-dropzone" id="tasks-inprogress-container"></div>
            </div>

            <div class="kanban-column" id="column-inreview" data-status="In Review">
              <div class="column-header status-inreview">
                <span class="status-dot"></span>
                <h3>In review</h3>
                <span class="tasks-count-badge"></span>
              </div>
              <div class="cards-dropzone" id="tasks-inreview-container"></div>
            </div>

            <div class="kanban-column" id="column-done" data-status="Done">
              <div class="column-header status-done">
                <span class="status-dot"></span>
                <h3>Done</h3>
                <span class="tasks-count-badge"></span>
              </div>
              <div class="cards-dropzone" id="tasks-done-container"></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}

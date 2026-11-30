<p align="center">
  <img src="./src/assets/siro-idle.png" alt="Siro Plan mascot" width="110"/>
</p>

<h1 align="center">Siro Plan - Project &amp; Task Management ♡</h1>

<p align="center">
  A modular, multi-theme project and task management web application featuring an interactive Kanban board, real-time analytics dashboard, and an integrated Pomodoro focus timer.
  <br/>
  Built with Vanilla JavaScript (ES6 Modules) and Semantic CSS, powered by a Spring Boot &amp; MySQL REST API.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-Design_Tokens-1572B6?style=flat-square&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/REST_API-Spring_Boot-6DB33F?style=flat-square&logo=springboot&logoColor=white"/>
  <img src="https://img.shields.io/badge/Deploy-Cloudflare_Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white"/>
</p>



## Project Links

- **Live Demo (Cloudflare Workers):** [https://siroplan.elynzx.workers.dev/](https://siroplan.elynzx.workers.dev/)

- **Backend Repository:** [Siro Plan Backend (Spring Boot + MySQL)](https://github.com/elynzx/siroplan-backend)



## Tech Stack

| Category | Technology |
| :--- | :--- |
| **Core Language** | Vanilla JavaScript (ES6+ Modules, OOP, `async/await`) |
| **Markup & Accessibility** | Semantic HTML5 + ARIA attributes |
| **Styling Architecture** | Modular CSS3 + Semantic Design Tokens (5 Dynamic Themes) |
| **API Integration** | Native `fetch` REST Client (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) |
| **Backend & Cloud DB** | Java 21 + Spring Boot 3 (Render) + MySQL 8 (Enzonic Cloud) |
| **Frontend Hosting** | Cloudflare Workers (`.workers.dev` Static Assets) |
| **Typography & Icons** | Google Fonts (`Baloo 2`, `Nunito`, `Karla`), Boxicons, Pixel Icon Library |


## Prerequisites

- **Modern Web Browser** (Chrome, Edge, Firefox, Safari)
- **VS Code Live Server** (or any static HTTP server for ES6 Modules)
- **Siro Plan Backend** running locally on `http://localhost:8080` or deployed on **Render**



## Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/elynzx/siroplan.git
   cd siroplan
   ```

2. **Configure the Backend API URL**

   In `src/services/apiNotification.js`, `BASE_URL` automatically switches between your local Spring Boot server and the deployed Render API:

   ```javascript
   const isLocalhost =
     window.location.hostname === "localhost" ||
     window.location.hostname === "127.0.0.1";

   export const BASE_URL = isLocalhost
     ? "http://localhost:8080/api"
     : "https://siroplan-backend.onrender.com/api";
   ```

3. **Run the development server**

   - Open the project folder in **Visual Studio Code**.
   - Right-click `index.html` and select **Open with Live Server**.



## Architecture

The project follows a **Modular Domain & View Architecture**, separating data models, REST API services, in-memory state managers, shared UI components, and view-specific modules to ensure clean separation of concerns without external frameworks.

```bash
src/
├── assets/       # Siro mascot sprites, avatars, and icons
├── components/   # Global UI components (Sidebar, Pomodoro, Splash, Theme Modal)
├── css/          # Design tokens, theme palettes, reset, and reusable UI primitives
├── models/       # Domain entity classes (Project, Task, SubTask, ThemeConfig)
├── services/     # REST API clients (projectApi, taskApi) and state Managers
├── utils/        # Form validators and helper utilities
└── views/        # Feature views (Dashboard, Projects, Kanban Board & Modals)
```



## Key Features

- **Kanban Board:** Four workflow columns (`To Do`, `In Progress`, `In Review`, `Done`) with drag-and-drop, project tabs, live search, priority badges (`Low`, `Medium`, `High`), and subtasks.
- **Analytics Dashboard:** Global completion progress bar, KPI summary cards, per-project progress tracking, and task status breakdown.
- **Projects Hub:** Filterable project view (`All`, `Pending`, `Completed`), inline project renaming (`PUT`), and deletion (`DELETE`).
- **5 Dynamic Themes:** Instant theme switching across **Warm Calm**, **Fairy**, **Matcha**, **Slate**, and **Dark** via CSS custom properties.
- **Pomodoro Focus Buddy:** Built-in focus/break timer in the sidebar with animated Siro states (`Focus`, `Break`, `Idle`) and saved preferences.
- **Splash Screen & API Feedback:** Initial wake-up screen while connecting to the cloud backend and floating notifications for API responses.


## Commit Convention (Conventional Commits)

To maintain a clean and professional Git history, the following commit prefixes are used:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` UI or formatting changes without logic modifications
- `refactor:` Code improvements without adding features or fixing bugs

## Engineering Standards

- **Single Responsibility Principle (SRP):** Clear separation between HTTP calls (`projectApi.js`, `taskApi.js`), domain state (`ProjectManager.js`, `TaskManager.js`), and DOM rendering (`views/`).
- **Zero-Framework Modular JS:** Built purely with native ES6 modules and Object-Oriented Programming.
- **Server-First UI Updates:** Every creation, edition, status change, and deletion awaits confirmation and MySQL-generated `UUID`s from the Spring Boot backend before updating the DOM.

## Resources

- [MDN Web Docs — Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) — Asynchronous HTTP communication.
- [MDN Web Docs — ES6 Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — Native JavaScript modularization.
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/static-assets/) — Static asset deployment on `.workers.dev`.
- [Boxicons](https://boxicons.com/) & [Pixel Icon Library](https://github.com/hackernoon/pixel-icon-library) — UI iconography.

---

<p align="center">Built with ♡ by <a href="https://github.com/elynzx">@elynzx</a> · <a href="https://linkedin.com/in/evelynpascualc">LinkedIn</a></p>

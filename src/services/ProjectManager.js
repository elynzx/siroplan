import { Project } from "../models/Project.js";
import {
  getProjectsFromApi,
  createProjectInApi,
  updateProjectInApi,
  deleteProjectInApi,
} from "./projectApi.js";

export class ProjectManager {
  constructor() {
    this.projectList = [];
    this.activeProjectId = "all";
  }

  async fetchProjects() {
    try {
      const apiProjects = await getProjectsFromApi();

      this.projectList = [];
      for (const projectItem of apiProjects) {
        const project = new Project(projectItem.id, projectItem.title);
        this.projectList.push(project);
      }

      return this.projectList;
    } catch {
      this.projectList = [];
      return [];
    }
  }

  async addProject(title) {
    const newProjectData = await createProjectInApi({ title: title.trim() });
    const newProject = new Project(newProjectData.id, newProjectData.title);

    this.projectList.push(newProject);
    return newProject;
  }

  getProjectById(projectId) {
    return this.projectList.find(
      (project) => String(project.id) === String(projectId),
    );
  }

  getAllProjects() {
    return this.projectList;
  }

  setActiveProject(projectId) {
    this.activeProjectId = String(projectId);
  }

  getActiveProject() {
    return this.activeProjectId;
  }

  async updateProject(projectId, newTitle) {
    const formattedTitle = newTitle ? newTitle.trim() : "";
    if (!formattedTitle) return null;

    const updatedProjectData = await updateProjectInApi(projectId, {
      title: formattedTitle,
    });

    const project = this.getProjectById(projectId);
    if (project && updatedProjectData) {
      project.title = updatedProjectData.title;
    }
    return project;
  }

  async deleteProject(projectId) {
    await deleteProjectInApi(projectId);

    this.projectList = this.projectList.filter(
      (project) => String(project.id) !== String(projectId),
    );

    if (String(this.activeProjectId) === String(projectId)) {
      this.activeProjectId = "all";
    }
  }
}

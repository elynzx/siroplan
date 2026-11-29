import { Task } from "../models/Task.js";
import { SubTask } from "../models/SubTask.js";

const TASKS_KEY = "tasks_key";
const TASK_ID_KEY = "task_id_key";

export class TaskManager {
  constructor() {
    this.taskList = [];
    this.taskId = 1;
  }

  addTask(
    title,
    description,
    projectId,
    assignee,
    deadline,
    priority,
    status,
    subTasks = [],
    updatedAt,
  ) {
    const newTask = new Task(
      this.taskId,
      title,
      description,
      projectId,
      assignee,
      deadline,
      priority,
      status,
      subTasks,
      updatedAt,
    );

    this.taskList.push(newTask);
    this.taskId++;
    this.saveToLocalStorage();
    return newTask;
  }

  getTaskById(taskId) {
    return this.taskList.find((task) => task.id === Number(taskId));
  }

  getAllTasks() {
    return this.taskList;
  }

  getTasksWithStatus(status) {
    return this.taskList.filter((task) => task.status === status);
  }

  getTasksWithProject(projectId) {
    return this.taskList.filter(
      (task) => Number(task.project) === Number(projectId),
    );
  }

  updateTaskStatus(taskId, newStatus) {
    const task = this.getTaskById(taskId);
    if (task) {
      task.status = newStatus;
      task.updatedAt = new Date().toISOString();
      this.saveToLocalStorage();
    }
  }

  updateTaskData(
    taskId,
    newTitle,
    newDescription,
    newProjectId,
    newAssignee,
    newDeadline,
    newPriority,
    newStatus,
    newSubTasks,
  ) {
    const task = this.getTaskById(taskId);
    if (task) {
      task.title = newTitle || task.title;
      task.description = newDescription || task.description;
      task.project = newProjectId || task.project;
      task.assignee = newAssignee || task.assignee;
      task.deadline = newDeadline || task.deadline;
      task.priority = newPriority || task.priority;
      task.status = newStatus || task.status;
      task.subTasks = newSubTasks || task.subTasks;
      task.updatedAt = new Date().toISOString();
      this.saveToLocalStorage();
    }
  }

  deleteTask(taskId) {
    this.taskList = this.taskList.filter((task) => task.id !== Number(taskId));
    this.saveToLocalStorage();
  }

  /* SubTasks */
  addSubtask(taskId, description, completed = false) {
    const task = this.getTaskById(taskId);
    if (!task || !description || description.trim() === "") {
      return null;
    }

    if (!Array.isArray(task.subTasks)) {
      task.subTasks = [];
    }

    const newSubtask = new SubTask(description.trim(), Boolean(completed));
    task.subTasks.push(newSubtask);
    this.saveToLocalStorage();
    return newSubtask;
  }

  toggleSubtask(taskId, subtaskId) {
    const task = this.getTaskById(taskId);
    if (!task || !Array.isArray(task.subTasks)) {
      return null;
    }

    const subtask = task.subTasks.find((subTask) => subTask.id === subtaskId);
    if (!subtask) {
      return null;
    }

    subtask.completed = !subtask.completed;
    this.saveToLocalStorage();
    return subtask;
  }

  deleteSubtask(taskId, subtaskId) {
    const task = this.getTaskById(taskId);
    if (!task || !Array.isArray(task.subTasks)) {
      return;
    }
    task.subTasks = task.subTasks.filter((subtask) => subtask.id !== subtaskId);
    this.saveToLocalStorage();
  }

  saveToLocalStorage() {
    localStorage.setItem(TASKS_KEY, JSON.stringify(this.taskList));
    localStorage.setItem(TASK_ID_KEY, this.taskId);
  }

  loadFromLocalStorage() {
    const storedTasks = localStorage.getItem(TASKS_KEY);
    if (storedTasks !== null) {
      this.taskList = JSON.parse(storedTasks);
    }

    const lastTaskId = localStorage.getItem(TASK_ID_KEY);
    if (lastTaskId !== null) {
      this.taskId = Number(lastTaskId);
    }
  }
}

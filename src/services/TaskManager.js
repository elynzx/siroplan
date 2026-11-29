import { Task } from "../models/Task.js";
import { SubTask } from "../models/SubTask.js";
import {
  getTasksFromApi,
  createTaskInApi,
  updateTaskInApi,
  updateTaskStatusInApi,
  toggleSubTaskInApi,
  deleteTaskInApi,
} from "./taskApi.js";

const TASK_STATUS = {
  "To Do": "TO_DO",
  "In Progress": "IN_PROGRESS",
  "In Review": "IN_REVIEW",
  Done: "DONE",
};

const TASK_STATUS_MAPPING = {
  TO_DO: "To Do",
  IN_PROGRESS: "In Progress",
  IN_REVIEW: "In Review",
  DONE: "Done",
};

const TASK_PRIORITY = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
};

const TASK_PRIORITY_MAPPING = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

function buildTaskFromApi(fetchedTask) {
  const subTaskList = [];

  if (Array.isArray(fetchedTask.subTasks)) {
    for (const item of fetchedTask.subTasks) {
      const subTask = new SubTask(item.description, item.completed, item.id);
      subTaskList.push(subTask);
    }
  }

  return new Task(
    fetchedTask.id,
    fetchedTask.title,
    fetchedTask.description,
    fetchedTask.projectId,
    fetchedTask.assignee,
    fetchedTask.deadline,
    TASK_PRIORITY_MAPPING[fetchedTask.priority] || fetchedTask.priority,
    TASK_STATUS_MAPPING[fetchedTask.status] || fetchedTask.status,
    subTaskList,
    fetchedTask.updatedAt,
  );
}

export class TaskManager {
  constructor() {
    this.taskList = [];
  }

  async fetchTasks() {
    try {
      const apiTasks = await getTasksFromApi();

      this.taskList = [];
      for (const taskItem of apiTasks) {
        const task = buildTaskFromApi(taskItem);
        this.taskList.push(task);
      }

      return this.taskList;
    } catch {
      this.taskList = [];
      return [];
    }
  }

  async addTask(
    title,
    description,
    projectId,
    assignee,
    deadline,
    priority,
    status,
    subTasks = [],
  ) {
    const taskToSend = {
      title: title.trim(),
      description: description.trim(),
      projectId: projectId,
      assignee: assignee.trim(),
      deadline: deadline,
      priority: TASK_PRIORITY[priority] || priority,
      status: TASK_STATUS[status] || "TO_DO",
      subTasks: subTasks,
    };

    const newTaskData = await createTaskInApi(taskToSend);
    const newTask = buildTaskFromApi(newTaskData);

    this.taskList.push(newTask);
    return newTask;
  }

  getTaskById(taskId) {
    return this.taskList.find((task) => String(task.id) === String(taskId));
  }

  getAllTasks() {
    return this.taskList;
  }

  getTasksWithStatus(status) {
    return this.taskList.filter((task) => task.status === status);
  }

  getTasksWithProject(projectId) {
    return this.taskList.filter(
      (task) => String(task.project) === String(projectId),
    );
  }

  async updateTaskStatus(taskId, newStatus) {
    const statusForApi = TASK_STATUS[newStatus] || newStatus;

    const updatedTaskStatusData = await updateTaskStatusInApi(taskId, {
      status: statusForApi,
    });

    const updatedTask = buildTaskFromApi(updatedTaskStatusData);
    const index = this.taskList.findIndex(
      (task) => String(task.id) === String(taskId),
    );
    if (index !== -1) {
      this.taskList[index] = updatedTask;
    }
    return updatedTask;
  }

  async updateTaskData(
    taskId,
    newTitle,
    newDescription,
    newProjectId,
    newAssignee,
    newDeadline,
    newPriority,
    newStatus,
    newSubTasks = [],
  ) {
    const taskToSend = {
      title: newTitle.trim(),
      description: newDescription.trim(),
      projectId: newProjectId,
      assignee: newAssignee.trim(),
      deadline: newDeadline,
      priority: TASK_PRIORITY[newPriority] || newPriority,
      status: TASK_STATUS[newStatus] || "TO_DO",
      subTasks: newSubTasks,
    };

    const updatedTaskData = await updateTaskInApi(taskId, taskToSend);
    const updatedTask = buildTaskFromApi(updatedTaskData);

    const index = this.taskList.findIndex(
      (task) => String(task.id) === String(taskId),
    );
    if (index !== -1) {
      this.taskList[index] = updatedTask;
    }
    return updatedTask;
  }

  async deleteTask(taskId) {
    await deleteTaskInApi(taskId);

    this.taskList = this.taskList.filter(
      (task) => String(task.id) !== String(taskId),
    );
  }

  async toggleSubtask(taskId, subtaskId) {
    const task = this.getTaskById(taskId);
    if (!task) {
      return null;
    }

    const updatedSubTask = await toggleSubTaskInApi(subtaskId);
    const subtask = task.subTasks.find(
      (st) => String(st.id) === String(subtaskId),
    );

    if (subtask && updatedSubTask) {
      subtask.completed = updatedSubTask.completed;
    }
    return subtask;
  }
}

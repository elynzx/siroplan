import {
  BASE_URL,
  handleHttpError,
  handleConnectionError,
} from "./apiNotification.js";

const TASKS_URL = `${BASE_URL}/tasks`;

export async function getTasksFromApi() {
  try {
    const response = await fetch(TASKS_URL, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    return await response.json();
  } catch (error) {
    handleConnectionError(error);
  }
}

export async function createTaskInApi(taskData) {
  try {
    const response = await fetch(TASKS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(taskData),
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    return await response.json();
  } catch (error) {
    handleConnectionError(error);
  }
}

export async function updateTaskInApi(taskId, taskData) {
  try {
    const response = await fetch(`${TASKS_URL}/${taskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(taskData),
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    return await response.json();
  } catch (error) {
    handleConnectionError(error);
  }
}

export async function updateTaskStatusInApi(taskId, statusData) {
  try {
    const response = await fetch(`${TASKS_URL}/${taskId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(statusData),
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    return await response.json();
  } catch (error) {
    handleConnectionError(error);
  }
}

export async function toggleSubTaskInApi(subTaskId) {
  try {
    const response = await fetch(`${TASKS_URL}/subtasks/${subTaskId}/toggle`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    return await response.json();
  } catch (error) {
    handleConnectionError(error);
  }
}

export async function deleteTaskInApi(taskId) {
  try {
    const response = await fetch(`${TASKS_URL}/${taskId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      await handleHttpError(response);
    }
  } catch (error) {
    handleConnectionError(error);
  }
}

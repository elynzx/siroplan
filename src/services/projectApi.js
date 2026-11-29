import {
  BASE_URL,
  handleHttpError,
  handleConnectionError,
} from "./apiNotification.js";

const PROJECTS_URL = `${BASE_URL}/projects`;

export async function getProjectsFromApi() {
  try {
    const response = await fetch(PROJECTS_URL, {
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

export async function createProjectInApi(projectData) {
  try {
    const response = await fetch(PROJECTS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(projectData),
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    return await response.json();
  } catch (error) {
    handleConnectionError(error);
  }
}

export async function updateProjectInApi(projectId, projectData) {
  try {
    const response = await fetch(`${PROJECTS_URL}/${projectId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(projectData),
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    return await response.json();
  } catch (error) {
    handleConnectionError(error);
  }
}

export async function deleteProjectInApi(projectId) {
  try {
    const response = await fetch(`${PROJECTS_URL}/${projectId}`, {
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

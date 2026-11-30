const isLocalhost =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

export const BASE_URL = isLocalhost
  ? "http://localhost:8080/api"
  : "https://siroplan-backend.onrender.com/api";

export function showApiNotification(message) {

  const splashScreen = document.getElementById("splashScreen");
  if (splashScreen && !splashScreen.classList.contains("is-hidden")) {
    return;
  }

  const existing = document.getElementById("apiNotificationBanner");
  if (existing) {
    existing.remove();
  }

  const banner = document.createElement("div");
  banner.id = "apiNotificationBanner";
  banner.setAttribute("role", "alert");
  banner.style.position = "fixed";
  banner.style.top = "20px";
  banner.style.right = "20px";
  banner.style.zIndex = "10001";
  banner.style.maxWidth = "400px";
  banner.style.padding = "14px 18px";
  banner.style.borderRadius = "12px";
  banner.style.border = "1.5px solid var(--border-color)";
  banner.style.backgroundColor = "var(--color-error)";
  banner.style.color = "#ffffff";
  banner.style.fontFamily = "var(--font-title)";
  banner.style.fontSize = "14px";
  banner.style.fontWeight = "700";
  banner.style.lineHeight = "1.4";
  banner.style.boxShadow = "var(--shadow-md)";
  banner.textContent = message;

  document.body.appendChild(banner);

  setTimeout(() => {
    if (banner.parentNode) {
      banner.remove();
    }
  }, 8000);
}

export async function handleHttpError(response) {
  let errorMessage = "Something went wrong. Please try again in a moment.";

  if (response.status === 400) {
    const errorsMap = await response.json();
    errorMessage = "Please check the form: " + Object.values(errorsMap).join(" | ");
  } else if (response.status === 404) {
    errorMessage = await response.text();
  } else if (response.status >= 500) {
    errorMessage =
      "Siro's server is waking up from sleep mode (free cloud hosting). Please wait about 30–50 seconds and refresh the page!";
  }

  showApiNotification(errorMessage);
  throw new Error(errorMessage);
}

export function handleConnectionError(error) {
  if (error instanceof TypeError) {
    showApiNotification(
      "Siro's server is waking up from sleep mode (free cloud hosting). Please wait about 30–50 seconds and refresh the page!",
    );
  }
  throw error;
}

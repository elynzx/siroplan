// Helper pause used to control splash screen timing
function wait(delayInMillis) {
  return new Promise((resolve) => setTimeout(resolve, delayInMillis));
}

export function setSplashMessage(message) {
  const splashStatus = document.querySelector("#splashScreen .splash-status");
  if (splashStatus) {
    splashStatus.textContent = message;
  }
}

export function startSplashScreen() {
  const startTime = Date.now();

  // If the backend takes more than 2s to respond,
  // switch the splash text to let the user know Siro is waiting for the server.
  const wakeUpTimer = setTimeout(() => {
    setSplashMessage("Hang tight with Siro while the server wakes up...");
  }, 2000);

  return { startTime, wakeUpTimer };
}

export async function finishSplashScreen(splashState) {
  const splashScreen = document.getElementById("splashScreen");
  if (!splashScreen) return;

  // Cancel the wake-up message timer if the server responded quickly
  if (splashState && splashState.wakeUpTimer) {
    clearTimeout(splashState.wakeUpTimer);
  }

  // Keep the splash screen visible for at least 1.6s so the entrance animation looks smooth
  const startTime = splashState ? splashState.startTime : Date.now();
  const elapsed = Date.now() - startTime;
  const remainingTime = Math.max(0, 1600 - elapsed);
  await wait(remainingTime);

  setSplashMessage("Ready! Welcome in ✦");
  await wait(550);

  splashScreen.classList.add("is-hidden");
  setTimeout(() => splashScreen.remove(), 650);
}

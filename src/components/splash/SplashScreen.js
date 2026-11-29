function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function setSplashMessage(message) {
  const splashStatus = document.querySelector("#splashScreen .splash-status");
  if (splashStatus) {
    splashStatus.textContent = message;
  }
}

export async function finishSplashScreen(startTime) {
  const splashScreen = document.getElementById("splashScreen");
  if (!splashScreen) return;

  const elapsed = Date.now() - startTime;
  const remainingTime = Math.max(0, 1600 - elapsed);
  await wait(remainingTime);

  setSplashMessage("Ready! Welcome in ✦");
  await wait(550);

  splashScreen.classList.add("is-hidden");
  setTimeout(() => splashScreen.remove(), 650);
}

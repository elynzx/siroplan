const POMODORO_STORAGE_KEY = "siro_pomodoro_state";

export class PomodoroStorage {
  save(state) {
    try {
      localStorage.setItem(POMODORO_STORAGE_KEY, JSON.stringify(state));
    } catch (error) {}
  }

  load() {
    try {
      const saved = localStorage.getItem(POMODORO_STORAGE_KEY);
      if (saved === null) {
        return null;
      }
      return JSON.parse(saved);
    } catch (error) {
      return null;
    }
  }
}

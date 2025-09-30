import { BrowserEventData } from "./events/browser-custom-event";
import { BrowserEvent } from "./events/browser-event-type";
import PomodoroTimer from "./pomodoro-timer";

function start(duration: number) {
  PomodoroTimer.getInstance().start(duration);
}

function stop() {
  PomodoroTimer.getInstance().stop();
}

function pause() {
  PomodoroTimer.getInstance().pause();
}

function on(event: BrowserEvent, callback: (event: CustomEvent<{ detail: BrowserEventData }>) => void) {
  window.addEventListener(event, callback as EventListener);
}

function off(event: BrowserEvent, callback: (event: CustomEvent<{ detail: BrowserEventData }>) => void) {
  window.removeEventListener(event, callback as EventListener);
}

export {
  start,
  stop,
  pause,
  on,
  off,
};
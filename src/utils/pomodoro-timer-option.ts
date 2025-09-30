export type PomodoroTimerOptions = {
  maxCycle: number;
  focusSeconds: number;
  shortBreakSeconds: number;
  longBreakSeconds: number;
}

export default class PomodoroTimerOption {
  public maxCycle: number;
  public focusSeconds: number;
  public shortBreakSeconds: number;
  public longBreakSeconds: number;

  constructor(options: PomodoroTimerOptions) {
    this.maxCycle = options.maxCycle;
    this.focusSeconds = options.focusSeconds;
    this.shortBreakSeconds = options.shortBreakSeconds;
    this.longBreakSeconds = options.longBreakSeconds;
  }
}
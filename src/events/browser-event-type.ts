const BROWSER_EVENT_TYPE = {
  TIMER_START: 'ptj:timer-start',
  TIMER_PAUSE: 'ptj:timer-pause',
  TIMER_STOP: 'ptj:timer-stop',
} as const;

export type BrowserEvent = typeof BROWSER_EVENT_TYPE[keyof typeof BROWSER_EVENT_TYPE];
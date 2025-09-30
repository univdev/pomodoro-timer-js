export type BrowserEventData = {
  duration: number;
  currentTime: number;
  cycle: number;
  type: 'focus' | 'short-break' | 'long-break';
}

export class BrowserCustomEvent {
  private data: BrowserEventData;

  constructor(data: BrowserEventData) {
    this.data = data;
  }

  getData() {
    return this.data;
  }
}

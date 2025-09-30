export class EventQueue<C extends CustomEvent> {
  private queue: C[] = [];

  public push(event: C) {
    return this.queue.push(event);
  }

  public shift() {
    return this.queue.shift();
  }

  public getQueue() {
    return this.queue;
  }

  public clear() {
    this.queue = [];
  }
}
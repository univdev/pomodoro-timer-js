import { WORKER_MESSAGE_EVENTS, WorkerMessage } from "./messages/worker-message";
import { ERRORS } from "./errors";
import { MAIN_THREAD_MESSAGE_EVENTS, MainThreadMessage, MainThreadMessageData } from "./messages/main-thread-message";

/**
 * @description 싱글톤 패턴으로 라이브러리 전체에서 사용하는 타이머 클래스
 */
export default class PomodoroTimer {
  private static instance: PomodoroTimer;
  private worker: Worker | null = null;

  private constructor() {}
  
  setWorker(worker: Worker) {
    this.worker = worker;

    this.worker.addEventListener('message', (event) => {
      if (MainThreadMessage.isMainThreadMessage(event.data)) {
        const message = MainThreadMessage.fromObject(event.data);

        switch (message.getEvent()) {
          case MAIN_THREAD_MESSAGE_EVENTS.TIMER_START:
            const timerStartData = message.getData() as MainThreadMessageData<typeof MAIN_THREAD_MESSAGE_EVENTS.TIMER_START>;
            this.start(timerStartData.duration);
            break;
          case MAIN_THREAD_MESSAGE_EVENTS.TIMER_PAUSE:
            this.pause();
            break;
        }
      }
    });
  }

  public start(duration: number) {
    if (this.worker === null) throw new Error(ERRORS.WORKER_NOT_SET);

    const message = new WorkerMessage(WORKER_MESSAGE_EVENTS.TIMER_START, { duration }).toObject();
    this.worker.postMessage(message);
  }

  public pause() {
    if (this.worker === null) throw new Error(ERRORS.WORKER_NOT_SET);

    const message = new WorkerMessage(WORKER_MESSAGE_EVENTS.TIMER_PAUSE).toObject();
    this.worker.postMessage(message);
  }

  public stop() {
    if (this.worker === null) throw new Error(ERRORS.WORKER_NOT_SET);

    const message = new WorkerMessage(WORKER_MESSAGE_EVENTS.TIMER_STOP).toObject();
    this.worker.postMessage(message);
  }

  public static getInstance(): PomodoroTimer {
    if (!this.instance === undefined)
      this.instance = new PomodoroTimer();

    return this.instance;
  }
}
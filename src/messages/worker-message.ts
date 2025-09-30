/**
 * @description 웹 워커에서 메인스레드로 메시지를 보낼 때 사용하는 클래스
 */
export const WORKER_MESSAGE_EVENTS = {
  /** 타이머 진행 방향 변경 */
  CHANGED_DIRECTION: 'CHANGED_DIRECTION',
  /** 타이머 목표 시간 변경 */
  CHANGED_DURATION: 'CHANGED_DURATION',
  /** 타이머 현재 시간 변경 */
  CHANGED_CURRENT_TIME: 'CHANGED_CURRENT_TIME',
  /** 1초 경과 */
  PASSED_ONE_SECOND: 'ONE_SECOND_PASSED',
  /** 타이머 틱 */
  TICK: 'TICK',
  /** 타이머 시작 */
  TIMER_START: 'TIMER_START',
  /** 타이머 종료 */
  TIMER_STOP: 'TIMER_STOP',
  /** 타이머 일시 정지 */
  TIMER_PAUSE: 'TIMER_PAUSE',
  /** 타이머 종료 */
  TIMER_OVER: 'TIMER_OVER',
} as const;

export type WorkerMessageEvent = typeof WORKER_MESSAGE_EVENTS[keyof typeof WORKER_MESSAGE_EVENTS];
export type WorkerMessageData<E extends WorkerMessageEvent> =
  E extends typeof WORKER_MESSAGE_EVENTS.TIMER_START
    ? {
      duration: number;
    }
    : {};

export class WorkerMessage {
  private event: WorkerMessageEvent;
  private data: WorkerMessageData<WorkerMessageEvent>;

  constructor(event: WorkerMessageEvent, data?: WorkerMessageData<WorkerMessageEvent>) {
    this.event = event;
    this.data = data ?? {} as WorkerMessageData<WorkerMessageEvent>;
  }
  
  getEvent(): WorkerMessageEvent {
    return this.event;
  }

  getData(): WorkerMessageData<WorkerMessageEvent> {
    return this.data;
  }

  toObject(): { event: WorkerMessageEvent, data: WorkerMessageData<WorkerMessageEvent> } {
    return {
      event: this.event,
      data: this.data,
    };
  }

  static fromObject<E extends WorkerMessageEvent>(object: { event: E, data: WorkerMessageData<E> }): WorkerMessage {
    return new WorkerMessage(object.event, object.data);
  }

  static isWorkerMessage(object: any) {
    if (typeof object !== 'object') return false;
    if (Object.values(WORKER_MESSAGE_EVENTS).includes(object.event) === false) return false;
    if (typeof object.data !== 'object') return false;
    
    return true;
  }
}
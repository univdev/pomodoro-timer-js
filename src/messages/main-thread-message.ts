export const MAIN_THREAD_MESSAGE_EVENTS = {
  SET_DURATION: 'SET_DURATION',
  SET_CURRENT_TIME: 'SET_CURRENT_TIME',
  SET_CONTINUE_WHEN_END: 'SET_CONTINUE_WHEN_END',
  TIMER_START: 'TIMER_START',
  TIMER_STOP: 'TIMER_STOP',
  TIMER_PAUSE: 'TIMER_PAUSE',
} as const;

export type MainThreadMessageEvent = typeof MAIN_THREAD_MESSAGE_EVENTS[keyof typeof MAIN_THREAD_MESSAGE_EVENTS];
export type MainThreadMessageData<E extends MainThreadMessageEvent> =
  E extends typeof MAIN_THREAD_MESSAGE_EVENTS.TIMER_START ?
    {
      duration: number;
    }
    :
    E extends typeof MAIN_THREAD_MESSAGE_EVENTS.SET_DURATION ?
    {
      duration: number;
    }
    :
    E extends typeof MAIN_THREAD_MESSAGE_EVENTS.SET_CURRENT_TIME ?
    {
      currentTime: number;
    }
    :
    E extends typeof MAIN_THREAD_MESSAGE_EVENTS.SET_CONTINUE_WHEN_END ?
    {
      isContinueWhenEnd: boolean;
    }
    : {};

/**
 * @description 메인스레드에서 웹 워커로 메시지를 보낼 때 사용하는 클래스
 */
export class MainThreadMessage<E extends MainThreadMessageEvent> {
  private event: E;
  private data: MainThreadMessageData<E>;

  constructor(event: E, data?: MainThreadMessageData<E>) {
    this.event = event;
    this.data = data ?? {} as MainThreadMessageData<E>;
  }

  getEvent(): E {
    return this.event;
  }

  getData(): MainThreadMessageData<E> {
    return this.data;
  }

  toObject(): { event: E, data: MainThreadMessageData<E> } {
    return {
      event: this.event,
      data: this.data,
    };
  }

  static fromObject<E extends MainThreadMessageEvent>(object: { event: E, data: MainThreadMessageData<E> }): MainThreadMessage<E> {
    return new MainThreadMessage(object.event, object.data);
  }

  static isMainThreadMessage(object: any) {
    if (typeof object !== 'object') return false;
    if (Object.values(MAIN_THREAD_MESSAGE_EVENTS).includes(object.event) === false) return false;
    if (typeof object.data !== 'object') return false;
    
    return true;
  }
}
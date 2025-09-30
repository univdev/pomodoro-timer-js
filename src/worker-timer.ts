import { MAIN_THREAD_MESSAGE_EVENTS, MainThreadMessage } from "./messages/main-thread-message";

(() => {
  let duration: number = 0;
  let currentTime: number = 0;
  let direction = -1;
  let timerInterval: number | null = null;

  /**
   * @description 타이머 진행 시간 설정
   */
  function setDuration(duration: number) {
    duration = duration;
  }

  /**
   * @description 타이머의 현재 시간 설정
   */
  function setCurrentTime(currentTime: number) {
    currentTime = currentTime;
  }

  /**
   * @description 타이머의 현재 시간 초기화
   */
  function resetCurrentTime() {
    if (direction === -1) {
      currentTime = duration;
    } else {
      currentTime = 0;
    }
  }

  /**
   * @description 타이머 진행 방향 설정
   */
  function setDirection(direction: 1 | -1) {
    direction = direction;
  }

  /**
   * @description 타이머 시작
   */
  function startTimer() {
    if (timerInterval !== null) return;

    const startTime = performance.now();
    
    timerInterval = self.setInterval(() => {
      const now = performance.now();
      setCurrentTime(currentTime + direction * (now - startTime));
    }, 10);
  }

  /**
   * @description 타이머 일시정지
   */
  function pauseTimer() {
    if (timerInterval === null) return;

    self.clearInterval(timerInterval);
    timerInterval = null;
  }

  /**
   * @description 타이머 종료
   */
  function stopTimer() {
    if (timerInterval === null) return;
    self.clearInterval(timerInterval);
    resetCurrentTime();
    timerInterval = null;
  }

  /**
   * @description 타이머 종료 여부 확인
   */
  function isOver() {
    if (direction === -1 && currentTime <= 0) {
      return true;
    }

    if (direction === 1 && currentTime >= duration) {
      return true;
    }

    return false;
  }

  self.addEventListener('message', (event) => {
    
    if (event.data instanceof MainThreadMessage) {
      switch (event.data.getEvent()) {
        case MAIN_THREAD_MESSAGE_EVENTS.TIMER_START:
          startTimer();
          break;

        case MAIN_THREAD_MESSAGE_EVENTS.TIMER_STOP:
          stopTimer();
          break;

        case MAIN_THREAD_MESSAGE_EVENTS.TIMER_PAUSE:
          pauseTimer();
          break;

        case MAIN_THREAD_MESSAGE_EVENTS.SET_DURATION:
          const durationMessage = event.data as MainThreadMessage<typeof MAIN_THREAD_MESSAGE_EVENTS.SET_DURATION>;
          setDuration(durationMessage.getData().duration);
          break;

        case MAIN_THREAD_MESSAGE_EVENTS.SET_CURRENT_TIME:
          const currentTimeMessage = event.data as MainThreadMessage<typeof MAIN_THREAD_MESSAGE_EVENTS.SET_CURRENT_TIME>;
          setCurrentTime(currentTimeMessage.getData().currentTime);
          break;
      }
    }
  })
})();
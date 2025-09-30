# 🍅 Pomodoro Timer

pomodoro-timer-js는 뽀모도로 타이머를 개발하기 위한 여러 귀찮고 힘든 작업을 대신해주는 라이브러리입니다.

## ✅ 장점

- ✅ Web Worker를 활용한 보다 정교한 타이머
- ✅ 유연한 커스터마이징
- ✅ 오디오 플레이 기능
- ✅ Zero Dependency

## ⚒️ 설정 방법

```ts
import "pomodoro-timer-js/load-worker"; // 전역 페이지에서 추가
```

```ts
import { start, pause, stop } from "pomodoro-timer-js";

start(); // 타이머 시작
pause(); // 타이머 일시 정지
pause(); // 타이머 정지 후 시간 롤백
```

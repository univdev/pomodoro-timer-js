import PomodoroTimer from "../pomodoro-timer";
import getCodeToUrl from "../utils/getCodeToUrl";

const workerCode = `
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkerMessageEvent = void 0;
var MESSAGE_EVENTS = [
    'TIMER_START',
    'TIMER_STOP',
    'TIMER_PAUSE',
];
var WorkerMessageEvent = /** @class */ (function () {
    function WorkerMessageEvent(event) {
        this.event = event;
    }
    WorkerMessageEvent.prototype.getEvent = function () {
        return this.event;
    };
    return WorkerMessageEvent;
}());
exports.WorkerMessageEvent = WorkerMessageEvent;
`;

(() => {
    if (typeof window === 'undefined') throw new Error('Cannot load worker in server side');

    const worker = new Worker(getCodeToUrl(workerCode));

    PomodoroTimer.getInstance().setWorker(worker);
})();
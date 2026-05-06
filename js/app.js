import { initClockModule } from './modules/ClockModule.js';
import { initCounterModule } from './modules/CounterModule.js';

/**
 * app.js: File Nhạc Trưởng (Entry Point)
 * Kết nối các Module lớn vào trang web chính.
 */
document.addEventListener('DOMContentLoaded', () => {
    const appRoot = document.getElementById('app');

    // 1. Khởi tạo Module Đồng hồ
    const clock = initClockModule();
    appRoot.appendChild(clock);

    // 2. Khởi tạo Module Bộ đếm
    const counter = initCounterModule();
    appRoot.appendChild(counter);

    console.log("🚀 Modular App is running!");
});

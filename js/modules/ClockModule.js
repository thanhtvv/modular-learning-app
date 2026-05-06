import { createDisplay } from '../components/Display.js';

/**
 * Module: Clock
 * Nhiệm vụ: Tự động cập nhật thời gian.
 * Nó "thông minh" vì biết cách sử dụng setInterval và xử lý dữ liệu Date.
 */
export function initClockModule() {
    const section = document.createElement('section');
    section.className = 'module-section';
    section.innerHTML = '<h2>🕒 Real-time Clock</h2>';

    // Gọi Component Display ra xài
    const clockDisplay = createDisplay("00:00:00");
    section.appendChild(clockDisplay.element);

    // Logic "thông minh" của Module
    const updateTime = () => {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        clockDisplay.update(timeString);
    };

    setInterval(updateTime, 1000);
    updateTime(); // Chạy ngay lần đầu

    return section;
}

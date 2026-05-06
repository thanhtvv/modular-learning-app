import { createDisplay } from '../components/Display.js';
import { createButton } from '../components/Button.js';

/**
 * Module: Counter
 * Nhiệm vụ: Quản lý một con số có thể tăng giảm.
 * Nó "thông minh" vì quản lý "Trạng thái" (State) của con số.
 */
export function initCounterModule() {
    const section = document.createElement('section');
    section.className = 'module-section';
    section.innerHTML = '<h2>🔢 Interactive Counter</h2>';

    let count = 0;

    // 1. Dùng Component Display để hiện số
    const counterDisplay = createDisplay(count);
    section.appendChild(counterDisplay.element);

    const controls = document.createElement('div');
    controls.className = 'controls';

    // 2. Dùng Component Button để điều khiển
    const btnDown = createButton('-', () => {
        count--;
        counterDisplay.update(count);
    }, 'danger');

    const btnUp = createButton('+', () => {
        count++;
        counterDisplay.update(count);
    }, 'success');

    controls.appendChild(btnDown);
    controls.appendChild(btnUp);
    section.appendChild(controls);

    return section;
}

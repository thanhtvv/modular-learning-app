/**
 * Component: Display
 * Nhiệm vụ: Chỉ hiển thị một đoạn văn bản hoặc con số với style đẹp.
 * Nó "ngu ngốc", không biết dữ liệu đến từ đâu.
 */
export function createDisplay(initialValue = "00:00:00") {
    const container = document.createElement('div');
    container.className = 'display-container';
    
    const text = document.createElement('span');
    text.className = 'display-text';
    text.innerText = initialValue;
    
    container.appendChild(text);

    // Trả về cả element và một hàm để cập nhật giá trị từ bên ngoài
    return {
        element: container,
        update: (newValue) => {
            text.innerText = newValue;
        }
    };
}

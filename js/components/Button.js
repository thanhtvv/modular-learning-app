/**
 * Component: Button
 * Nhiệm vụ: Hiển thị một nút bấm.
 * Nó nhận vào "label" và một hàm "onClick" từ bên ngoài.
 */
export function createButton(label, onClick, variant = 'primary') {
    const button = document.createElement('button');
    button.className = `btn btn-${variant}`;
    button.innerText = label;
    
    button.addEventListener('click', onClick);
    
    return button;
}

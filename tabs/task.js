// task.js
document.addEventListener('DOMContentLoaded', () => {
    // Находим все вкладки и содержимое
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab__content');

    // Добавляем обработчик события для каждой вкладки
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            // Удаляем класс активной вкладки у всех вкладок
            tabs.forEach(t => t.classList.remove('tab_active'));
            // Добавляем класс активной вкладки к текущей вкладке
            tab.classList.add('tab_active');

            // Скрываем все содержимое вкладок
            tabContents.forEach(content => content.classList.remove('tab__content_active'));
            // Показываем содержимое для текуще выбранной вкладки
            tabContents[index].classList.add('tab__content_active');
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    // Находим все элемент dropdown
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const valueElement = dropdown.querySelector('.dropdown__value');
        const listElement = dropdown.querySelector('.dropdown__list');

        // Открываем/закрываем список при нажатии на значение
        valueElement.addEventListener('click', () => {
            listElement.classList.toggle('dropdown__list_active');
        });

        // Обрабатываем выбор элемента из списка
        dropdown.querySelectorAll('.dropdown__item').forEach(item => {
            const link = item.querySelector('.dropdown__link');
            link.addEventListener('click', (event) => {
                event.preventDefault(); // предотвращаем переход по ссылке
                valueElement.textContent = link.textContent; // меняем текст на выбранный
                listElement.classList.remove('dropdown__list_active'); // закрываем список
            });
        });
    });

    // Закрываем выпадающий список, если кликнули вне его
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.dropdown')) {
            dropdowns.forEach(dropdown => {
                const listElement = dropdown.querySelector('.dropdown__list');
                listElement.classList.remove('dropdown__list_active');
            });
        }
    });
});
// 1. Проверяем, что Bridge загрузился
if (!window.WebApp) {
    document.getElementById('status').textContent =
        'Ошибка: MAX Bridge не загружен. Откройте приложение внутри MAX.';
}

// 2. Показываем приветствие из initDataUnsafe (только для отображения!)
const user = window.WebApp?.initDataUnsafe?.user;
if (user) {
    document.getElementById('user-greeting').textContent =
        `Здравствуйте, ${user.first_name}!`;
} else {
    document.getElementById('user-greeting').textContent = 'Пользователь не определён';
}

// 3. Обработчик кнопки "Показать врачей"
document.getElementById('load-doctors').addEventListener('click', async () => {
    const statusEl = document.getElementById('status');
    const listEl = document.getElementById('doctors-list');
    statusEl.textContent = 'Загрузка...';
    listEl.innerHTML = '';

    try {
        // initData — это подписанная строка, её нужно передавать в заголовке
        const initData = window.WebApp.initData;

        const response = await fetch('const API_BASE = 'https://invalid-putting-reggae-eat.trycloudflare.com';', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Init-Data': initData
            },
            body: JSON.stringify({})
        });

        if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            throw new Error(err.detail || `HTTP ${response.status}`);
        }

        const doctors = await response.json();

        // Отображаем список
        listEl.innerHTML = doctors.map(d =>
            `<div class="doctor-card">
                <strong>${d.name}</strong>
                <span>${d.specialty}</span>
            </div>`
        ).join('');

        statusEl.textContent = `Найдено врачей: ${doctors.length}`;
    } catch (error) {
        statusEl.textContent = `Ошибка: ${error.message}`;
    }
});

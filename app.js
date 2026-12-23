// 1. Проверяем, загружен ли MAX Bridge
const isMaxEnv = Boolean(window.WebApp);
if (!isMaxEnv) {
    document.getElementById('status').textContent =
        'Режим браузера: MAX Bridge не загружен (используется тестовый initData).';
}

// 2. Приветствие из initDataUnsafe (только для отображения)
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
        // В MAX берём настоящий подписанный initData.
        // В обычном браузере (для локальной отладки) подставляем тестовую строку.
        const initData = window.WebApp?.initData;

        const response = await fetch('https://uqnro-87-255-228-29.free.pinggy.net/api/proxy/doctors', {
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

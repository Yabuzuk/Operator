// Переключение между ролями
const roleButtons = document.querySelectorAll('.role-btn');
const views = document.querySelectorAll('.view');

roleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const role = btn.dataset.role;
        
        roleButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        views.forEach(v => v.classList.remove('active'));
        document.getElementById(`${role}-view`).classList.add('active');
    });
});

// Форма отправителя
document.getElementById('sender-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Заявка отправлена! (демо-режим)');
});

// Форма водителя
document.getElementById('driver-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Профиль сохранён! (демо-режим)');
});

// Кнопки принятия/отклонения предложений
document.querySelectorAll('.btn-success').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Предложение принято! (демо-режим)');
    });
});

document.querySelectorAll('.btn-secondary').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Предложение отклонено! (демо-режим)');
    });
});

// Кнопки оператора
document.querySelectorAll('.btn-small').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Функция в разработке (демо-режим)');
    });
});

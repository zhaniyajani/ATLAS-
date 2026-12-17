// Открывает и закрывает меню на телефоне
// Этот код работает в браузере, а не на сервере
// Он подключён внизу каждой страницы
const button = document.getElementById('menu-button');
const menu = document.getElementById('menu');

// Функция выполняется не сразу, а при каждом нажатии на кнопку
button.addEventListener('click', function () {
  // classList: список CSS-классов элемента
  // toggle: если класса нет, добавляет его, если есть, убирает
  // Первое нажатие открывает меню, второе закрывает
  menu.classList.toggle('menu--open');
});

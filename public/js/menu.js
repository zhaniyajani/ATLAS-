// opens and closes the menu on a phone
const button = document.getElementById('menu-button');
const menu = document.getElementById('menu');

button.addEventListener('click', function () {
  menu.classList.toggle('menu--open');
});

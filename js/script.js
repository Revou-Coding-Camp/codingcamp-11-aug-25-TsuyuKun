const hiNameEl = document.getElementById('hiName');
const changeName = document.getElementById('changeName');

function askName() {
  const input = prompt('Please enter your name:', hiNameEl.textContent || '');
  if (input && input.trim().length > 0) {
    hiNameEl.textContent = input.trim();
  }
}
changeName.addEventListener('DOMContentLoaded', askName);
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => { if (hiNameEl.textContent === 'Guest') askName(); }, 300);
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

const form = document.getElementById('messageForm');
const box = document.getElementById('submittedBox');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value.trim();

  document.getElementById('out-time').textContent = new Date().toString();
  document.getElementById('out-name').textContent = name;
  document.getElementById('out-email').textContent = email;
  document.getElementById('out-message').textContent = message;

  box.classList.remove('hidden');
});


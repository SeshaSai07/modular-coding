import createNavbar from './components/navbar.js';
import createFooter from './components/footer.js';

document.getElementById('nav').appendChild(createNavbar());
document.getElementById('footer').appendChild(createFooter());

// If already logged in, redirect to todos
if (localStorage.getItem('currentUser')) {
  window.location.href = 'todos.html';
}

const form = document.getElementById('loginForm');
const msg = document.getElementById('msg');

function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    msg.style.color = 'red';
    msg.textContent = 'Invalid credentials.';
    return;
  }

  localStorage.setItem('currentUser', JSON.stringify(user));
  msg.style.color = 'green';
  msg.textContent = 'Login successful! Redirecting to todos...';
  setTimeout(() => { window.location.href = 'todos.html'; }, 700);
});
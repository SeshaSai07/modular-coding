import createNavbar from './components/navbar.js';
import createFooter from './components/footer.js';

document.getElementById('nav').appendChild(createNavbar());
document.getElementById('footer').appendChild(createFooter());

// If already logged in, redirect to todos
if (localStorage.getItem('currentUser')) {
  window.location.href = 'todos.html';
}

const form = document.getElementById('signupForm');
const msg = document.getElementById('msg');

function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  if (!name || !email || !password) {
    msg.style.color = 'red';
    msg.textContent = 'All fields are required.';
    return;
  }

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    msg.style.color = 'red';
    msg.textContent = 'User with this email already exists. Please login.';
    return;
  }

  users.push({ name, email, password });
  saveUsers(users);
  msg.style.color = 'green';
  msg.textContent = 'Signup successful! Redirecting to login...';
  setTimeout(() => { window.location.href = 'login.html'; }, 900);
});
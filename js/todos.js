import createNavbar from './components/navbar.js';
import createFooter from './components/footer.js';
import { displayTodos } from './modules/displayTodos.js';

document.getElementById('nav').appendChild(createNavbar());
document.getElementById('footer').appendChild(createFooter());

const userInfoDiv = document.getElementById('userInfo');
const todosContainer = document.getElementById('todosContainer');
const logoutBtn = document.getElementById('logoutBtn');

// Protect page: only accessible if logged in
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
if (!currentUser) {
  // if not logged in, redirect to login page
  window.location.href = 'login.html';
} else {
  userInfoDiv.innerHTML = `<strong>Hi, ${currentUser.name} (${currentUser.email})</strong>`;
}

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
});

// fetch todos and render using displayTodos
fetch('https://jsonplaceholder.typicode.com/todos')
  .then(res => {
    if (!res.ok) throw new Error('Fetch failed');
    return res.json();
  })
  .then(data => {
    // optionally filter to first 20
    const first20 = data.slice(0, 20);
    displayTodos(first20, todosContainer);
  })
  .catch(err => {
    todosContainer.textContent = 'Failed to load todos.';
    console.error(err);
  });
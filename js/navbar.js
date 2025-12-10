// js/components/navbar.js
// Exports a function that returns a Navbar DOM element.
// It reads localStorage.currentUser to decide links (Login/Signup vs Todos/Logout).
export default function createNavbar() {
  const header = document.createElement('header');
  header.style.display = 'flex';
  header.style.justifyContent = 'space-between';
  header.style.alignItems = 'center';
  header.style.padding = '10px 20px';
  header.style.background = '#0b67a2';
  header.style.color = 'white';

  const left = document.createElement('div');
  left.innerHTML = `<a href="index.html" style="color:white;text-decoration:none;font-weight:bold;margin-right:12px;">My App</a>`;

  const nav = document.createElement('nav');

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

  if (currentUser) {
    // logged in: show Todos and Logout
    nav.innerHTML = `
      <a href="index.html" style="color:white;margin-right:12px;text-decoration:none;">Home</a>
      <a href="todos.html" style="color:white;margin-right:12px;text-decoration:none;">Todos</a>
      <span id="navbar-user" style="margin-right:12px;">${escapeHtml(currentUser.name)}</span>
      <button id="navbar-logout" style="padding:6px 10px;border-radius:6px;border:none;cursor:pointer;">Logout</button>
    `;
  } else {
    // not logged in: show Signup and Login
    nav.innerHTML = `
      <a href="index.html" style="color:white;margin-right:12px;text-decoration:none;">Home</a>
      <a href="signup.html" style="color:white;margin-right:12px;text-decoration:none;">Signup</a>
      <a href="login.html" style="color:white;margin-right:12px;text-decoration:none;">Login</a>
      <a href="todos.html" style="color:white;margin-right:12px;text-decoration:none;">Todos</a>
    `;
  }

  header.appendChild(left);
  header.appendChild(nav);

  // Attach logout handler if present
  setTimeout(() => {
    const logoutBtn = header.querySelector('#navbar-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        // after logout, navigate to login page
        window.location.href = 'login.html';
      });
    }
  }, 0);

  return header;
}

// Basic sanitiser for names shown in navbar to prevent injection
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
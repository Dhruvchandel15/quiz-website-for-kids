// GLOBAL SITE-WIDE JS
document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') document.body.classList.add('dark');
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });
  }

  // AUTH: open modal buttons
  const authModal = document.getElementById('authModal');
  const openLogin = document.getElementById('openLogin');
  const openRegister = document.getElementById('openRegister');
  const closeAuth = document.getElementById('closeAuth');
  const regForm = document.getElementById('registerForm');
  const logForm = document.getElementById('loginForm');

  if (openLogin) openLogin.addEventListener('click', () => {
    authModal.style.display = 'flex';
    regForm.style.display = 'none';
    logForm.style.display = 'block';
  });
  if (openRegister) openRegister.addEventListener('click', () => {
    authModal.style.display = 'flex';
    regForm.style.display = 'block';
    logForm.style.display = 'none';
  });
  if (closeAuth) closeAuth.addEventListener('click', () => authModal.style.display = 'none');

  // toggle inside modal
  const showLogin = document.getElementById('showLogin');
  const showRegister = document.getElementById('showRegister');
  if (showLogin) showLogin.addEventListener('click', (e) => { e.preventDefault(); regForm.style.display='none'; logForm.style.display='block'; });
  if (showRegister) showRegister.addEventListener('click', (e) => { e.preventDefault(); regForm.style.display='block'; logForm.style.display='none'; });

  // Register logic
  const registerBtn = document.getElementById('registerBtn');
  if (registerBtn) {
    registerBtn.addEventListener('click', () => {
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const pass = document.getElementById('regPass').value;
      const err = document.getElementById('regError');
      if (!name || !email || !pass) { err.textContent = 'Please fill all fields.'; return; }
      if (localStorage.getItem('user:' + email)) { err.textContent = 'Account exists. Try login.'; return; }
      const user = { name, email, pass, created: Date.now() };
      localStorage.setItem('user:' + email, JSON.stringify(user));
      localStorage.setItem('currentUser', name);
      authModal.style.display = 'none';
      updateAuthUI();
      alert('Registration successful — welcome ' + name + '!');
    });
  }

  // Login logic
  const loginBtn = document.getElementById('loginBtn');
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const pass = document.getElementById('loginPass').value;
      const err = document.getElementById('loginError');
      const raw = localStorage.getItem('user:' + email);
      const user = raw ? JSON.parse(raw) : null;
      if (user && user.pass === pass) {
        localStorage.setItem('currentUser', user.name);
        authModal.style.display = 'none';
        updateAuthUI();
        alert('Welcome back, ' + user.name + '!');
      } else {
        err.textContent = 'Incorrect email or password.';
      }
    });
  }

  // update auth UI
  function updateAuthUI() {
    const current = localStorage.getItem('currentUser');
    const authArea = document.getElementById('authArea');
    if (!authArea) return;
    if (current) {
      authArea.innerHTML = `<span class="muted">Hi, ${current}</span> <button id="logoutBtn" class="btn small alt">Logout</button>`;
      const logoutBtn = document.getElementById('logoutBtn');
      logoutBtn.addEventListener('click', () => { localStorage.removeItem('currentUser'); updateAuthUI(); });
    } else {
      authArea.innerHTML = `<button id="openLogin" class="btn small">Login</button> <button id="openRegister" class="btn small alt">Register</button>`;
      // rebind open handlers
      document.getElementById('openLogin').addEventListener('click', () => { authModal.style.display='flex'; regForm.style.display='none'; logForm.style.display='block'; });
      document.getElementById('openRegister').addEventListener('click', () => { authModal.style.display='flex'; regForm.style.display='block'; logForm.style.display='none'; });
    }
  }
  updateAuthUI();

  // Coming soon popup — attach to buttons with .comingSoon or .comingSoon-link
  document.querySelectorAll('.comingSoon').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const popup = document.createElement('div');
      popup.className = 'popup';
      popup.innerHTML = `
        <div class="popup-content">
          <h2>🚧 Coming Soon!</h2>
          <p>We're working hard to bring this feature for you. Stay tuned!</p>
          <button id="closePopupOk">Okay!</button>
        </div>
      `;
      document.body.appendChild(popup);
      document.getElementById('closePopupOk').addEventListener('click', () => popup.remove());
    });
  });

  // If we're on leaderboard page, render table
  if (location.pathname.includes('leaderboard.html')) {
    renderLeaderboard();
  }
});

// Renders leaderboard table (used on leaderboard.html)
function renderLeaderboard() {
  const tbody = document.querySelector('#leaderboardTable tbody');
  if (!tbody) return;
  tbody.innerHTML = '';
  const data = JSON.parse(localStorage.getItem('leaderboard')) || [];
  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">No scores yet. Play a quiz to get listed!</td></tr>`;
    return;
  }
  // sort by percent (desc)
  data.sort((a,b) => b.percent - a.percent);
  data.forEach((item, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${item.name}</td>
      <td>${item.subject}</td>
      <td>${item.level}</td>
      <td>${item.score}/${item.total}</td>
      <td>${item.percent}%</td>
      <td>${item.date}</td>
    `;
    tbody.appendChild(tr);
  });
}
// 🌙 Theme Toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  });
}

// 🚪 Logout Functionality
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('loggedInUser');
    alert('You have been logged out!');
    window.location.href = 'index.html';
  });
}

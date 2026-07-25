// Registro / login / sesión, todo simulado con localStorage.
// DEMO: las contraseñas se guardan en texto plano en el navegador del usuario.
// No usar credenciales reales ni replicar este esquema en producción.

const USERS_KEY = "ts_users";
const SESSION_KEY = "ts_session";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

function setSession(username) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ username }));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function registerUser(username, email, password) {
  const users = getUsers();
  const exists = users.some(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  );
  if (exists) {
    return { ok: false, error: "Ese nombre de usuario ya existe." };
  }
  users.push({ username, email, password });
  saveUsers(users);
  return { ok: true };
}

function loginUser(username, password) {
  const users = getUsers();
  const user = users.find(
    (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
  );
  if (!user) {
    return { ok: false, error: "Usuario o contraseña incorrectos." };
  }
  setSession(user.username);
  return { ok: true, username: user.username };
}

function logoutUser() {
  clearSession();
}

function initAuth() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const logoutBtn = document.getElementById("logoutBtn");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
    const errorEl = document.getElementById("loginError");
    const result = loginUser(username, password);
    if (!result.ok) {
      errorEl.textContent = result.error;
      return;
    }
    errorEl.textContent = "";
    loginForm.reset();
    refreshAuthUI();
  });

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("registerUsername").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const errorEl = document.getElementById("registerError");
    const successEl = document.getElementById("registerSuccess");
    const result = registerUser(username, email, password);
    if (!result.ok) {
      errorEl.textContent = result.error;
      successEl.textContent = "";
      return;
    }
    errorEl.textContent = "";
    successEl.textContent = "Cuenta creada. Ya podés iniciar sesión.";
    registerForm.reset();
  });

  logoutBtn.addEventListener("click", () => {
    logoutUser();
    refreshAuthUI();
  });

  refreshAuthUI();
}

function refreshAuthUI() {
  const session = getSession();
  const sessionInfo = document.getElementById("sessionInfo");
  const loggedOutView = document.getElementById("loggedOutView");
  const loggedInView = document.getElementById("loggedInView");
  const accountWelcome = document.getElementById("accountWelcome");

  if (session) {
    sessionInfo.textContent = `Sesión: ${session.username}`;
    loggedOutView.classList.add("hidden");
    loggedInView.classList.remove("hidden");
    accountWelcome.textContent = `¡Hola, ${session.username}! Ya podés participar en el foro.`;
  } else {
    sessionInfo.textContent = "";
    loggedOutView.classList.remove("hidden");
    loggedInView.classList.add("hidden");
  }

  if (typeof refreshForumUI === "function") {
    refreshForumUI();
  }
}

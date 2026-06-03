const USERS_KEY = "shop_users";
const SESSION_KEY = "shop_session";

const DEFAULT_USERS = [
  { id: 1, login: "admin",   password: "admin123",   role: "admin",   name: "Administrator", email: "admin@sklep.pl",   createdAt: new Date().toISOString(), active: true },
  { id: 2, login: "meneger", password: "123",        role: "manager", name: "Manager",       email: "manager@sklep.pl", createdAt: new Date().toISOString(), active: true },
  { id: 3, login: "Adrian",  password: "skibidi123", role: "user",    name: "Adrian K.",     email: "adrian@sklep.pl",  createdAt: new Date().toISOString(), active: true },
];

function seedUsers() {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
  }
}

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  return JSON.parse(sessionStorage.getItem(SESSION_KEY));
}

function saveSession(user) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

function login(loginName, password) {
  const users = getUsers();
  const user = users.find(u => u.login === loginName && u.password === password);

  if (!user) return { ok: false, msg: "Zły login lub hasło" };
  if (!user.active) return { ok: false, msg: "Konto jest nieaktywne" };

  const { password: _removed, ...safeUser } = user;
  saveSession(safeUser);
  return { ok: true, user: safeUser };
}

function logout() {
  clearSession();
  window.location.href = "index.html";
}

function currentUser() {
  return getSession();
}

const ROLE_RANK = { user: 1, manager: 2, admin: 3 };

function hasRole(role) {
  const user = currentUser();
  return user && ROLE_RANK[user.role] >= ROLE_RANK[role];
}

function isAdmin()   { return hasRole("admin"); }
function isManager() { return hasRole("manager"); }
function isLoggedIn() { return !!currentUser(); }

function createUser({ login, password, name, email, role }) {
  if (!isManager()) return { ok: false, msg: "Brak uprawnień" };

  const users = getUsers();
  if (users.find(u => u.login === login)) return { ok: false, msg: "Login zajęty" };

  const newUser = {
    id: Date.now(),
    login,
    password,
    name,
    email,
    role: isAdmin() ? role : "user",
    createdAt: new Date().toISOString(),
    active: true,
  };

  users.push(newUser);
  saveUsers(users);
  return { ok: true, user: newUser };
}

function updateUser(id, changes) {
  if (!isManager()) return { ok: false, msg: "Brak uprawnień" };

  const users = getUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return { ok: false, msg: "Nie znaleziono użytkownika" };

  if (!isAdmin() && (changes.role || users[idx].role === "admin")) {
    return { ok: false, msg: "Brak uprawnień do zmiany roli" };
  }

  users[idx] = { ...users[idx], ...changes };
  saveUsers(users);
  return { ok: true };
}

function deleteUser(id) {
  if (!isAdmin()) return { ok: false, msg: "Tylko admin może usuwać użytkowników" };
  saveUsers(getUsers().filter(u => u.id !== id));
  return { ok: true };
}

function toggleUserActive(id) {
  if (!isManager()) return { ok: false, msg: "Brak uprawnień" };

  const users = getUsers();
  const user = users.find(u => u.id === id);
  if (!user) return { ok: false, msg: "Nie znaleziono" };
  if (!isAdmin() && user.role === "admin") return { ok: false, msg: "Brak uprawnień" };

  user.active = !user.active;
  saveUsers(users);
  return { ok: true, active: user.active };
}

function requireLogin(redirectTo = "login.html") {
  if (!isLoggedIn()) window.location.href = redirectTo;
}

function requireRole(role, redirectTo = "index.html") {
  if (!hasRole(role)) {
    alert("Brak dostępu");
    window.location.href = redirectTo;
  }
}

seedUsers();

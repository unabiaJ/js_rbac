// ===== RBAC: roles, users, sessions =====
// NOTE: This is a front-end-only demo. Real apps verify logins on a server.

// 1) One place that says which dashboard belongs to which role.
const ROLE_DASHBOARDS = {
  admin: "dashboard/admin-dashboard.html",
  staff: "dashboard/staff-dashboard.html",
  student: "dashboard/student-dashboard.html",
};

// 2) Demo accounts (one per role).
const USERS = [
  { username: "admin", password: "admin123", role: "admin", name: "Alex Admin" },
  { username: "staff", password: "staff123", role: "staff", name: "Sam Staff" },
  { username: "student", password: "student123", role: "student", name: "Stella Student" },
];

const SESSION_KEY = "rbac_session";

// 3) Check credentials. Returns the session or null.
function login(username, password) {
  const user = USERS.find(u => u.username === username && u.password === password);
  if (!user) return null;

  const session = { username: user.username, name: user.name, role: user.role };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch (e) {
    return null;
  }
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
}

// 4) Path to a role's dashboard. prefix is "" from index.html and "../" from /dashboard pages.
function dashboardFor(role, prefix = "") {
  return prefix + (ROLE_DASHBOARDS[role] || "index.html");
}

// 5) Call at the top of every dashboard page. Blocks the wrong role.
function requireRole(allowedRole) {
  const session = getSession();

  if (!session) {                       // not logged in
    window.location.replace("../index.html");
    return null;
  }
  if (session.role !== allowedRole) {   // logged in, wrong dashboard
    window.location.replace(dashboardFor(session.role, "../"));
    return null;
  }

  // Fill in the shared header and logout button.
  document.getElementById("user-name").textContent = session.name;
  document.getElementById("user-role").textContent = session.role;
  document.getElementById("logout-btn").addEventListener("click", () => {
    logout();
    window.location.href = "../index.html";
  });
  return session;
}

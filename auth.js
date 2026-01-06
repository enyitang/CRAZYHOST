function signup(e) {
  e.preventDefault();
  localStorage.setItem("loggedIn", "true");
  window.location.href = "dashboard.html";
}

function login(e) {
  e.preventDefault();
  localStorage.setItem("loggedIn", "true");
  window.location.href = "dashboard.html";
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

function resetPassword(e) {
  e.preventDefault();
  alert("Password reset link sent (demo)");
}

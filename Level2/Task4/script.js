function register() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    showMessage("Please fill in all fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[username]) {
    showMessage("Username already exists!");
  } else {
    users[username] = password;
    localStorage.setItem("users", JSON.stringify(users));
    showMessage("Registered successfully! You can now log in.");
  }
}

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[username] && users[username] === password) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "dashboard.html";
  } else {
    showMessage("Invalid username or password.");
  }
}

function showMessage(msg) {
  document.getElementById("message").textContent = msg;
}

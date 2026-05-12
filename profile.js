/* SHOW SIGNUP UI */
function showSignup() {
  document.getElementById("signupBox").style.display = "block";
}

/* SHOW LOGIN UI */
function showLogin() {
  document.getElementById("signupBox").style.display = "none";
}

/* SIGNUP */
function signup() {
  const username = document.getElementById("signUser").value;
  const email = document.getElementById("signEmail").value;
  const pass = document.getElementById("signPass").value;

  if (!username || !email || !pass) return alert("Fill all fields!");

  localStorage.setItem("userName", username);
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPass", pass);

  alert("Account created successfully!");
  showLogin();
}

/* LOGIN */
function login() {
  const email = document.getElementById("loginEmail").value;
  const pass = document.getElementById("loginPass").value;

  if (
    email === localStorage.getItem("userEmail") &&
    pass === localStorage.getItem("userPass")
  ) {
    localStorage.setItem("loggedIn", true);
    alert("Login Successful!");
    location.reload();
  } else {
    alert("Invalid Username or Password");
  }
}

/* DASHBOARD USER DATA */
const logged = localStorage.getItem("loggedIn");
if (logged) {
  document.getElementById("authSection").style.display = "none";
  document.getElementById("profileSection").style.display = "block";

  const u = localStorage.getItem("userName");
  const e = localStorage.getItem("userEmail");
  const t = localStorage.getItem("musicTime") || "0 minutes";

  document.getElementById("pUser").textContent = u;
  document.getElementById("pEmail").textContent = e;
  document.getElementById("pTime").textContent = t;

  // NEW USERNAME BUTTON
  document.getElementById("usernameBtn").textContent = "👤 " + u;
}


/* LOGOUT */
function logout() {
  localStorage.removeItem("loggedIn");
  location.href = "index.html";
}

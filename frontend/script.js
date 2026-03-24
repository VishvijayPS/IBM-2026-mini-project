const API = "http://localhost:5000";

// Load currentUser from localStorage if exists
let currentUser = localStorage.getItem("currentUser") || "";

// Register
async function registerUser(username, password) {
  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
}

// Login
async function loginUser(username, password) {
  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (data.message === "Login successful") {
    currentUser = username;
    localStorage.setItem("currentUser", username); // Save login across pages
  }
  return data;
}

// Logout
function logout() {
  currentUser = "";
  localStorage.removeItem("currentUser");
  alert("Logged out!");
  window.location.href = "login.html";
}

// Save password
async function savePassword(site, password) {
  if (!currentUser) return { message: "Login first!" };

  const res = await fetch(`${API}/save`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: currentUser, site, password }),
  });
  return res.json();
}

// Get passwords
async function getPasswords() {
  if (!currentUser) return [];

  const res = await fetch(`${API}/passwords/${currentUser}`);
  return res.json();
}

// Theme toggle
function toggleTheme() {
  document.body.classList.toggle("dark");
}

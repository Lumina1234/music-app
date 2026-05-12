/* Open Artist */
function openArtist(name) {
  const urlName = encodeURIComponent(name);
  window.location.href = `artist.html?name=${urlName}`;
}

/* Open Mix */
function openMix(language) {
  const urlName = encodeURIComponent(language);
  window.location.href = `mix.html?mix=${urlName}`;
}

/* SEARCH */
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.onclick = () => searchArtist();
searchInput.onkeydown = (e) => { if (e.key === "Enter") searchArtist(); };

function searchArtist() {
  const query = searchInput.value.toLowerCase().trim();
  if (!query) return;

  document.querySelectorAll(".artist-card").forEach(card => {
    if (card.innerText.toLowerCase().includes(query)) {
      openArtist(card.innerText.trim());
    }
  });
}

/* USER NAVBAR DISPLAY */
const userBox = document.getElementById("userBox");
const username = localStorage.getItem("userName");
const email = localStorage.getItem("userEmail");
const logged = localStorage.getItem("loggedIn");

if (logged && username && email) {
  userBox.innerHTML = `
    <span>👤 ${username}</span>
    <span>📧 ${email}</span>
    <button onclick="openHistory()">History</button>
    <button onclick="logout()">Logout</button>
  `;
} else {
  userBox.innerHTML = `<button onclick="location.href='profile.html'">👤 Login</button>`;
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.reload();
}

function openHistory() {
  window.location.href = "history.html";
}

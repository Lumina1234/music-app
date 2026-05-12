const list = document.getElementById("historyList");
let history = JSON.parse(localStorage.getItem("history")) || [];

if (history.length === 0) {
  list.innerHTML = "<li>No recently played songs</li>";
}

history.forEach(item => {
  const li = document.createElement("li");
  li.textContent = `${item.song} — ${item.artist}`;
  li.onclick = () =>
    window.location.href = `player.html?artist=${encodeURIComponent(item.artist)}&song=${encodeURIComponent(item.song)}`;
  list.appendChild(li);
});

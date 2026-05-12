const params = new URLSearchParams(window.location.search);
const artist = params.get("artist");
const selectedSong = params.get("song");
document.getElementById("artist-name").textContent = artist;

/* -------------- SONG DATABASE STAYS SAME (use your full version) -------------- */
const songDatabase = { 
   "Anirudh": [
    "Fear", "I Am The Danger", "Jananayagan",
    "Kaathuvaakula Rendu Kaadhal", "Ragile Ragile",
    "Don'u", "Don'u Maari Thara Local",
    "Monica", "Powerhouse", "Pathikichu"
  ],
 "Yuvan Shankar Raja": [
  "Loosu Penne",
  "Yedho Ondru",
  "Oru Devathai",
  "Idhu Varai",
  "Iragai Pole",
  "Unakkagathane Intha Ullam",
  "Venmegam Pennaga",
  "Pogadhey",
  "Thuli Thuli",
  "Oru Kal Oru Kannadi"
],
 "GV Prakash": [
  "Kadhal Kan Kattudhe",
  "Yathe Yathe",
  "Un Mela Aasadhaan",
  "Venaam Machan",
  "Otha Sollaala",
  "Kanja Poovu Kannala",
  "Yaar Indha Saalai Oram",
  "Kanaave Kanaave",
  "Hey Penne",
  "Vijay Anthem"
],
"Haricharan": [
  "Unakkenna Venum Sollu",
  "Thuli Thuli",
  "Manase Manase",
  "Kadhalil Sodhappuvadhu Eppadi",
  "Pookkal Pookkum",
  "Mun Andhi",
  "Vizhiye Kalangathe",
  "Kannazhaga",
  "Aye Aye Aye",
  "Konjam Kaalam"
],
"Chinmayi": [
  "Oru Deivam Thantha Poove",
  "Anbil Avan",
  "Sara Sara Saara Kaathu",
  "Kilimanjaro",
  "Kaadhal Konjam",
  "Ondra Renda",
  "Idhayam Oram",
  "Holi Holi",
  "Mazhai Kuruvi",
  "Vaarayo Vaarayo"
],
"Ilaiyaraaja": [
  "Ilaya Nila",
  "Thenpaandi Cheemayile",
  "Sundari Kannal Oru Sethi",
  "Enn Iniya Pon Nilave",
  "Raja Raja Cholan",
  "Kannan Oru Kai Kuzhandhai",
  "Idhu Oru Pon Maalai Pozhuthu",
  "Nee Partha Parvai",
  "Poongatru Thirumbuma",
  "Mandram Vandha Thendral"
],/* TELUGU ARTISTS */
"Devi Sri Prasad": [
  "Top Lechipoddi",
  "Daddy Mummy",
  "Seeti Maar",
  "Saami Saami",
  "Ringa Ringa",
  "Jalsa Title Track",
  "Aa Ante Amalapuram",
  "Butta Bomma",
  "Srivalli DSP Version",
  "Ammadu Let’s Do Kummudu"
],

"Thaman S": [
  "Ramulo Ramula",
  "Daang Daang",
  "Naalo Neeku",
  "Leharaayi",
  "Ninnila",
  "Boss Party",
  "Samajavaragamana Thaman Version",
  "Dheera Dheera",
  "DJ Tillu Title Track"
],

"Sid Sriram Telugu": [
  "Samajavaragamana",
  "Srivalli",
  "Inkem Inkem Inkem Kaavaale",
  "Kalyani Vaccha Vaccha",
  "Arere Yekkada",
  "Manohari",
  "Kalaavathi",
  "Nijame Ne Chebuthunna",
  "Evo Evo Kalale",
  "Ninnu Kori Title Track"
],

"Anudeep Dev": [
  "Ramuloo Ramulaa Rap Mix",
  "Gaali Vaaluga Rap",
  "Chuttamalle",
  "Party Song",
],

"Geetha Madhuri": [
  "Pakka Local",
  "Top Lesi Poddi Female",
  "Jaragandi",
  "Ninne Ninne",
  "Darlingey",
],

"Sunitha Upadrashta": [
  "Vale Vale",
  "Edo Jarugutondi",
  "O Prema",
  "Ettukelli Povalanipisthunde",
  "Nee Needhana",
],/* HINDI ARTISTS */
"Arijit Singh": [
  "Tum Hi Ho",
  "Channa Mereya",
  "Kesariya",
  "Shayad",
  "Ae Dil Hai Mushkil",
],

"Shreya Ghoshal": [
  "Sun Raha Hai",
  "Teri Meri",
  "Manwa Laage",
  "Agar Tum Mil Jao",
  "Nagada Sang Dhol",
],

"Sonu Nigam": [
  "Abhi Mujh Mein Kahin",
  "Saathiya",
  "Kal Ho Naa Ho",
  "Har Ghadi Badal Rahi Hai",
  "Main Agar Kahoon",
],

"Udit Narayan": [
  "Pehla Nasha",
  "Mehndi Laga Ke Rakhna",
  "Papa Kehte Hain",
  "Tu Cheez Badi Hai Mast Mast",
  "Jaado Teri Nazar",
],

"Armaan Malik": [
  "Bol Do Na Zara",
  "Sab Tera",
  "Main Rahoon Ya Na Rahoon",
  "Wajah Tum Ho",
  "Jab Tak",
],

"Yo Yo Honey Singh": [
  "Blue Eyes",
  "Dheere Dheere",
  "Love Dose",
  "Brown Rang",
  "Desi Kalakaar",
],/* KANNADA ARTISTS */
"Vijay Prakash": [
  "Belageddu",
  "Ondu Malebillu",
  "Ninna Danigaagi",
  "Kareyole",
],

"Sanjith Hegde": [
  "Shaakuntle Sikkalu",
  "Thaaron Ke Shehar Kannada Version",
  "Kush Kush",
  "Maguva Maguva Unplugged Kannada",
],

"Arjun Janya": [
  "Jai Sriram",
  "Saaluthillave",
  "Neene Anna",
  "Yenendu Hesaridali",
  "Sanje Yaakagide",
],

"Chandan Shetty": [
  "Chocolate Girl",
  "3 Peg",
  "Tequila",
  "Party Freak",
  "Halagode",
],

"S. P. Balasubrahmanyam": [
  "Anuraga Ennisiddu",
  "Ee Bhoomi Bannada Buguri",
  "Hrudaya Rathri",
  "Neene Neene",
  "Thangaali Banthu Ninna",

],/* ENGLISH ARTISTS */
"Justin Bieber": [
  "Baby",
  "Sorry",
  "Love Yourself",
  "Peaches",
  "What Do You Mean",
],

"Ed Sheeran": [
  "Shape of You",
  "Perfect",
  "Thinking Out Loud",
  "Bad Habits",
  "Photograph",
],

"Ariana Grande": [
  "7 Rings",
  "Thank U Next",
  "Positions",
  "Side to Side",
  "No Tears Left to Cry",
],

"Billie Eilish": [
  "Bad Guy",
  "Lovely",
  "Ocean Eyes",
  "Bury a Friend",
  "Everything I Wanted",

],

"Selena Gomez": [
  "Lose You to Love Me",
  "Calm Down",
  "Come and Get It",
  "The Heart Wants What It Wants",
  "Wolves",
],

"Dua Lipa": [
  "Levitating",
  "New Rules",
  "Don’t Start Now",
  "One Kiss",
  "Break My Heart",
]/* paste your full database here */ };
/* ------------------------------------------------------------------------------ */

let index = selectedSong ? songDatabase[artist].indexOf(selectedSong) : 0;
let format = "mp3";

const audio = document.getElementById("audio");
const video = document.getElementById("video");
const songImg = document.getElementById("song-img");
const songTitle = document.getElementById("song-title");
const playPauseBtn = document.getElementById("playPause");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const timeLeftEl = document.getElementById("timeLeft");
const volumeBtn = document.getElementById("volumeBtn");

function loadSong(auto = false) {
  const song = songDatabase[artist][index];
  songTitle.textContent = song;

  if (format === "mp3") {
    songImg.style.display = "block";
    video.style.display = "none";
    songImg.src = `songs/${artist}/${song}.jpg`;
    audio.src = `songs/${artist}/${song}.mp3`;
  } else {
    songImg.style.display = "none";
    video.style.display = "block";
    video.src = `songs/${artist}/${song}.mp4`;
  }

  auto ? playSong() : pauseSong();
}
loadSong();

/* MP3 / MP4 */
document.getElementById("mp3-btn").onclick = () => { format = "mp3"; loadSong(true); };
document.getElementById("mp4-btn").onclick = () => { format = "mp4"; loadSong(true); };

/* PLAY / PAUSE */
function playSong() {
  (format === "mp3" ? audio : video).play();
  playPauseBtn.textContent = "⏸";
}
function pauseSong() {
  (format === "mp3" ? audio : video).pause();
  playPauseBtn.textContent = "▶";
}
playPauseBtn.onclick = () => {
  const p = (format === "mp3" ? audio : video);
  p.paused ? playSong() : pauseSong();
};

/* NEXT / PREVIOUS */
document.getElementById("next").onclick = () => { index = (index + 1) % songDatabase[artist].length; loadSong(true); };
document.getElementById("prev").onclick = () => { index = (index - 1 + songDatabase[artist].length) % songDatabase[artist].length; loadSong(true); };

/* AUTO NEXT */
audio.onended = () => document.getElementById("next").click();
video.onended = () => document.getElementById("next").click();

/* TIMESTAMP */
function formatTime(sec) {
  if (isNaN(sec)) return "00:00";
  return `${Math.floor(sec/60)}:${String(Math.floor(sec%60)).padStart(2,"0")}`;
}
function updateProgress() {
  const p = (format === "mp3" ? audio : video);
  progress.value = (p.currentTime / p.duration) * 100 || 0;
  currentTimeEl.textContent = formatTime(p.currentTime);
  timeLeftEl.textContent = formatTime(p.duration - p.currentTime);
}
audio.ontimeupdate = updateProgress;
video.ontimeupdate = updateProgress;

progress.oninput = () => {
  const p = (format === "mp3" ? audio : video);
  p.currentTime = (progress.value / 100) * p.duration;
};

/* MUTE */
let muted = false;
volumeBtn.onclick = () => {
  muted = !muted;
  audio.muted = muted;
  video.muted = muted;
  volumeBtn.textContent = muted ? "🔇" : "🔊";
};

/* BACK BUTTON */
document.getElementById("backBtn").onclick = () => history.back();

/* DOWN BUTTON → SEARCH PANEL */
const downBtn = document.getElementById("downBtn");
const searchArea = document.getElementById("searchArea");
let open = false;
downBtn.onclick = () => {
  open = !open;
  searchArea.style.display = open ? "block" : "none";
  downBtn.textContent = open ? "⬆" : "⬇";
};

/* SEARCH SONG OR ARTIST */
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

function doSearch() {
  const q = searchInput.value.toLowerCase().trim();
  searchResults.innerHTML = "";
  if (!q) return;

  for (const art in songDatabase) {
    songDatabase[art].forEach(song => {
      if (song.toLowerCase().includes(q) || art.toLowerCase().includes(q)) {
        const li = document.createElement("li");
        li.textContent = `${art} — ${song}`;
        li.onclick = () =>
          location.href = `player.html?artist=${encodeURIComponent(art)}&song=${encodeURIComponent(song)}`;
        searchResults.appendChild(li);
      }
    });
  }
}
searchBtn.onclick = doSearch;
searchInput.onkeydown = (e) => { if (e.key === "Enter") doSearch(); };

const params = new URLSearchParams(window.location.search);
const mixName = params.get("mix");

document.getElementById("mix-title").textContent = mixName;
document.getElementById("mix-img").src = `mix/${mixName}.jpg`;

/* --- MIX DATA (LANGUAGE SONGS) --- */
const mixSongs = {
  "English Mix": [
    { artist: "Justin Bieber", song: "Baby" },
    { artist: "Justin Bieber", song: "Sorry" },
    { artist: "Ed Sheeran", song: "Perfect" },
    { artist: "Ed Sheeran", song: "Shape of You" },
    { artist: "Ariana Grande", song: "7 Rings" },
    { artist: "Ariana Grande", song: "Thank U Next" },
    { artist: "Billie Eilish", song: "Bad Guy" },
    { artist: "Billie Eilish", song: "Lovely" },
    { artist: "Selena Gomez", song: "Calm Down" },
    { artist: "Selena Gomez", song: "Lose You to Love Me" },
    { artist: "Dua Lipa", song: "Levitating" },
    { artist: "Dua Lipa", song: "New Rules" }
  ],

  "Hindi Mix": [
    { artist: "Arijit Singh", song: "Tum Hi Ho" },
    { artist: "Arijit Singh", song: "Kesariya" },
    { artist: "Shreya Ghoshal", song: "Sun Raha Hai" },
    { artist: "Shreya Ghoshal", song: "Nagada Sang Dhol" },
    { artist: "Sonu Nigam", song: "Abhi Mujh Mein Kahin" },
    { artist: "Sonu Nigam", song: "Kal Ho Naa Ho" },
    { artist: "Udit Narayan", song: "Pehla Nasha" },
    { artist: "Udit Narayan", song: "Papa Kehte Hain" },
    { artist: "Armaan Malik", song: "Bol Do Na Zara" },
    { artist: "Yo Yo Honey Singh", song: "Love Dose" }
  ],

  "Tamil Mix": [
    { artist: "Anirudh", song: "Fear" },
    { artist: "Anirudh", song: "Jananayagan" },
    { artist: "Yuvan Shankar Raja", song: "Loosu Penne" },
    { artist: "Yuvan Shankar Raja", song: "Oru Devathai" },
    { artist: "GV Prakash", song: "Kadhal Kan Kattudhe" },
    { artist: "GV Prakash", song: "Otha Sollaala" },
    { artist: "Haricharan", song: "Unakkenna Venum Sollu" },
    { artist: "Haricharan", song: "Thuli Thuli" },
    { artist: "Chinmayi", song: "Oru Deivam Thantha Poove" },
    { artist: "Ilaiyaraaja", song: "Ilaya Nila" }
  ],

  "Telugu Mix": [
    { artist: "Devi Sri Prasad", song: "Butta Bomma" },
    { artist: "Devi Sri Prasad", song: "Seeti Maar" },
    { artist: "Thaman S", song: "Ramulo Ramula" },
    { artist: "Thaman S", song: "Ninnila" },
    { artist: "Sid Sriram Telugu", song: "Samajavaragamana" },
    { artist: "Sid Sriram Telugu", song: "Srivalli" },
    { artist: "Anudeep Dev", song: "Bang Bang Bangkok" },
    { artist: "Geetha Madhuri", song: "Pakka Local" },
    { artist: "Sunitha Upadrashta", song: "Oohale" },
    { artist: "Sunitha Upadrashta", song: "Vale Vale" }
  ],

  "Kannada Mix": [
    { artist: "Vijay Prakash", song: "Belageddu" },
    { artist: "Vijay Prakash", song: "Ondu Malebillu" },
    { artist: "Sanjith Hegde", song: "Kush Kush" },
    { artist: "Arjun Janya", song: "Jai Sriram" },
    { artist: "Arjun Janya", song: "Karabuu" },
    { artist: "Chandan Shetty", song: "3 Peg" },
    { artist: "S. P. Balasubrahmanyam", song: "Anuraga Ennisiddu" },
    { artist: "S. P. Balasubrahmanyam", song: "Ee Bhoomi Bannada Buguri" },
    { artist: "Chandan Shetty", song: "Chocolate Girl" }
  ]
};


/* ---- Load songs into list ---- */
const songList = document.getElementById("song-list");
mixSongs[mixName].forEach(({ artist, song }) => {
  const li = document.createElement("li");

  const img = document.createElement("img");
  img.src = `songs/${artist}/${song}.jpg`; 
  img.classList.add("song-thumb");
  li.appendChild(img);

  const text = document.createElement("span");
  text.textContent = `${song}`;
  li.appendChild(text);

  li.onclick = () =>
    window.location.href = `player.html?artist=${encodeURIComponent(artist)}&song=${encodeURIComponent(song)}`;

  songList.appendChild(li);
});

/* ---- Back Button ---- */
document.getElementById("backBtn").onclick = () => history.back();

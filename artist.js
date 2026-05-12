// Get artist name from URL
const params = new URLSearchParams(window.location.search);
const artistName = params.get("name");

document.getElementById("artist-name").textContent = artistName;
document.getElementById("artist-img").src = `artists/${artistName}.jpg`;


// SONG DATABASE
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
  "Jarasandha",
  "Ninne Ninne",
  "Darlingey",
],
/* HINDI ARTISTS */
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
  "Maguva Maguva Unplugged Kannada"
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
]








};


// Build Song List with Small Image
const songList = document.getElementById("song-list");
const songs = songDatabase[artistName];

if (songs) {
  songs.forEach(song => {
    const li = document.createElement("li");

    // Thumbnail
    const img = document.createElement("img");
    img.src = `songs/${artistName}/${song}.jpg`;
    img.classList.add("song-thumb");

    // Text
    const text = document.createElement("span");
    text.textContent = song;

    li.appendChild(img);
    li.appendChild(text);

    li.onclick = () => {
      window.location.href = `player.html?artist=${encodeURIComponent(artistName)}&song=${encodeURIComponent(song)}`;
    };

    songList.appendChild(li);
  });
} else {
  songList.innerHTML = "<li>No songs available</li>";
}


// ▶ Play First Song Button
document.getElementById("play-btn").onclick = () => {
  const firstSong = songs[0];
  window.location.href =
    `player.html?artist=${encodeURIComponent(artistName)}&song=${encodeURIComponent(firstSong)}`;
};

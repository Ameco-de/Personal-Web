
const audio = new Audio();

function playsound (sound){
    audio.pause();
    audio.src = sound;
    audio.currentTime = 0;
    audio.play();
}

const table = [
    ["HELP","Audio/HELP!!  - Kobo Kanaeru.mp3","Kobo karaneu"],
    ["Di Na Muli","Audio/Di Na Muli (Official) - The Itchyworms.mp3","itchyworms"],
    ["Color your night","Audio/Color Your Night.mp3","Someone"],
    ["Signal feat Such","Audio/Signal (feat. Such).mp3","rejection"],
    ["SUPADOPA","Audio/아야츠노 유니 ( Ayatsuno Yuni ) ‘SUPADOPA’ Music Video.mp3","Ayatsuni yuni"],
    ["Hysterical Night","Audio/ヒステリックナイトガール -Awakening- (feat. Such).mp3","PSYQUI"],
    ["Ophelia","Audio/The Lumineers - Ophelia (Official Music Video).mp3","The Lumineers"],
    ["Cross Over","Audio/Cross†Over (feat. LyuU).mp3","Hyun"],
    
]
for (let i = 0;i < table.length;i++ )
{
    const title = document.createElement("h3");
    title.classList.add("music_title");
    title.textContent = `${table[i][0]}`;
    const desc = document.createElement("p");
    desc.textContent = `${table[i][2]}`;
    desc.classList.add("music_desc");
    const play_button = document.createElement("img");
    play_button.id = "music_play";
    play_button.src="Assets/Icons/play.png";
    const music = document.getElementById("music");
    const music_card = document.createElement("div");
    const music_div = document.createElement("div");
    const music_cover = document.createElement("img");
    music_cover.src = `Assets/MusicCover/${table[i][0]}.jpg`;
    music_card.classList.add("music_card");
    music_card.onclick = () => playsound(table[i][1]);
    music_div.appendChild(music_cover);
    music_card.appendChild(music_div);
    music_card.appendChild(title);
    music_card.appendChild(desc);
    music_card.appendChild(play_button);
    music.appendChild(music_card);
}
function Random(min, max) {
  const low = Math.ceil(min);
  const high = Math.floor(max);
  return Math.floor(Math.random() * (high - low + 1)) + low;
}


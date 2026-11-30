const table = [
    ["HELP","Audio/HELP!!  - Kobo Kanaeru.mp3","Kobo karaneu",'0:00'],
    ["Di Na Muli","Audio/Di Na Muli (Official) - The Itchyworms.mp3","itchyworms",'0:00'],
    ["Color your night","Audio/Color Your Night.mp3","Someone",'0:00'],
    ["Signal feat Such","Audio/Signal (feat. Such).mp3","rejection",'0:00'],
    ["SUPADOPA","Audio/아야츠노 유니 ( Ayatsuno Yuni ) ‘SUPADOPA’ Music Video.mp3","Ayatsuni yuni",'0:00'],
    ["Hysterical Night","Audio/ヒステリックナイトガール -Awakening- (feat. Such).mp3","PSYQUI",'0:00'],
    ["Ophelia","Audio/The Lumineers - Ophelia (Official Music Video).mp3","The Lumineers",'0:00'],
    ["Cross Over","Audio/Cross†Over (feat. LyuU).mp3","Hyun",'0:00'],
    ["Godess Shot trick","Audio/Aiobahn +81 feat. DEMONDICE - DEMON'S SHOT (Official MV) [Theme for PUKEY GODDESS SHOT TRICK].mp3","Aiobahn +81",'0:00'],
    ["Tsuyogaru Girl","Audio/TSUYOGARU GIRL feat. Mossa(NECRY TALKIE) BotchiBoromaru - MV｜「Too Many Losing Heroines!」OP Theme.mp3","BochiMaru",'2:27'],
    ["Plastic Smile","Audio/WING - Plastic Smile (Official Video) (BEATBOX).mp3","Wing",'0:10'],
    ["This is what faling inlove feels like","Audio/JVKE - this is what falling in love feels like (Official Video).mp3","JVKE","0:38"],
    ["Finorza","Audio/fiиorza.mp3","Camellia/Nanahira","3:30"],
    ["BooooM","Audio/【original MV】BooooM!!!【hololive 宝鐘マリン】.mp3","Marine","2:10"],
    ["Its Not That I Like You","Audio/[JPz Central] It's Not Like I Like You!! (feat. Emirichu, Static-P & Amree).mp3","JPz Central","2:18"]

]

const manwha = [
    ["Noble Lady Reformation Guide","https://asurascans.com/comics/noble-lady-reformation-guide-ce13e3a9"],
    ["Na Kang Lim","https://comix.to/title/gxm97-webtoon-character-na-kang-lim"],
    ["The Regressor and the Blind Saintess","https://comix.to/title/d1y8g-the-regressor-and-the-blind-saintess"],
    ["MookHyang - Dark Lady","https://comix.to/title/qdxd-mookhyang-dark-lady"],
    ["Blink Master of the Magic Academy","https://comix.to/title/eklr-blink-master-of-the-magic-academy"],
    ["The Novel's Extra","https://comix.to/title/dy88-the-novels-extra"],
    ["Patron of Villains","https://comix.to/title/nk9re-patron-of-villains"],
    ["A Painter Who Draws Dungeons","https://comix.to/title/6062v-a-painter-who-draws-dungeons"],
    ["Error the Echo","https://comix.to/title/9lmnj-error-the-echo"],
    ["I Killed the Main Player","https://comix.to/title/5zznm-i-killed-the-main-player"],
    ["Kage no Jitsuryokusha ni Naritakute","https://comix.to/title/xl7v7-kage-no-jitsuryokusha-ni-naritakute"],
    ["How to Use a Returner","https://comix.to/title/53qnl-how-to-use-a-returner"]

]

const audio = new Audio();
const music_prev = document.getElementById("music_preview");
function playsound (sound){
    const curid = event.currentTarget.dataset.song_id;
    const music = document.getElementById("music_preview");
    audio.src = sound;
    

    audio.currentTime = 0;
    setTimeout(() => {
        const cover_preview = document.getElementById("music_cover");
        const title = document.getElementById("music_title");
        const desc = document.getElementById("mpd");
        cover_preview.src = `Assets/MusicCover/${table[curid][0]}.jpg`;
        title.textContent = table[curid][0];
        desc.textContent = table[curid][2];
       
        audio.currentTime = timeToSeconds(table[curid][3]);
        audio.play();
    },200)
    
}

function exitmusic(){
    audio.currentTime = 0;
    audio.pause();
}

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
    music_card.dataset.song_id = i;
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

for (let k = 0; k < manwha.length;k++)
{
    const manwha_body = document.getElementById("manwha");
    const manwha_card = document.createElement("a");
    const manwha_thumb = document.createElement("div");
    const thumb = document.createElement("img");
    const title = document.createElement("p");

    manwha_card.classList.add("manwha_card");
    manwha_thumb.classList.add("manwha_thumb");
    manwha_card.href = manwha[k][1];
    thumb.src = `Assets/ManwhaCover/${manwha[k][0]}.jpg`;
    title.textContent = manwha[k][0];


    manwha_card.appendChild(manwha_thumb);
    manwha_card.appendChild(title);
    manwha_thumb.appendChild(thumb);
    manwha_body.appendChild(manwha_card);

}

function Random(min, max) {
  const low = Math.ceil(min);
  const high = Math.floor(max);
  return Math.floor(Math.random() * (high - low + 1)) + low;
}

function timeToSeconds(timeStr) {
  const [minutes, seconds] = String(timeStr).split(':').map(Number);
  return (minutes * 60) + (seconds || 0);
}

setInterval(()=> {
    const music = document.getElementById("music_preview");
    if(!music){return;}
    
    if(audio.currentTime == 0 || audio.currentTime >= audio.duration)
    {   
        music.classList.add("exit_music");
    }
    else{
        music.classList.remove("exit_music");
    }
}  ,16)






let len = 33;
let i = Random(0,len);
const random = [];
while (random.length < len)
{
    while (random.includes(i))
    {
        i = Random(0,len);
    }
    random.push(i);
    const img = document.createElement("div");
    const imgsrc = document.createElement("img")
    const gallery = document.getElementById("gallery");
    img.onclick = () => previewimage();
    imgsrc.src= `Assets/Gallery/img ${i}.jpg`;
    img.appendChild(imgsrc);
    gallery.appendChild(img);
}

function Random(min, max) {
  const low = Math.ceil(min);
  const high = Math.floor(max);
  return Math.floor(Math.random() * (high - low + 1)) + low;
}


function previewimage(){
    const cur = event.target;
    const img = document.getElementById("img_preview");
    const preview = document.getElementById("preview_src");
    preview.src = cur.src;

    img.classList.add("img_active");
}

function exitpreview(){
    const img = document.getElementById("img_preview");
    img.classList.remove("img_active");
}

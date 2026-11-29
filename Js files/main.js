window.global = {
    bannerpos: 2,
}

let dropdown = false;
function nextbanner(){
     const img = document.getElementById("img");
    img.classList.add('transition');
    if (!img) return;
    img.src = `Assets/banners/banner${window.global.bannerpos}.jpg`;
    if (window.global.bannerpos < 9) { window.global.bannerpos++; }
    else { window.global.bannerpos = 1; } 
}

setInterval(() => {
    nextbanner();
}, 1500);

function DropDown(){
    const ui = document.getElementById("accounts");
    const text = document.getElementById("arrow");
    if (dropdown == false)
    {
        
        text.textContent = "ACCOUNTS /\\";
        ui.classList.add("drop");
        dropdown = true;
    }
    else{
        text.textContent = "ACCOUNTS \\/";
        ui.classList.remove("drop");
        dropdown = false;
    }
   
}
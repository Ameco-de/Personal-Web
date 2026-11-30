window.global = {
    bannerpos: 2,
}

let dropdown = false;
function nextbanner(){
     const img = document.getElementById("img");
    img.classList.add('transition');
    if (!img) return;
    img.src = `Assets/banners/banner${window.global.bannerpos}.jpg`;
    img.onerror = function () {
    window.global.bannerpos = 0 + Random(1,3);
    img.src = `Assets/banners/banner${window.global.bannerpos}.jpg`; 
    img.onerror = null; 
    };
    window.global.bannerpos = Random(1,24);

    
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

function Random(min, max) {
  const low = Math.ceil(min);
  const high = Math.floor(max);
  return Math.floor(Math.random() * (high - low + 1)) + low;
}

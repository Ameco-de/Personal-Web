window.global = {
    bannerpos: 2,
}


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


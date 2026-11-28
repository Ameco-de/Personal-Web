const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));



HTMLElement.prototype.AddPosition = function(x,y){
	this.posx = (this.posx || 0) + x;
	this.posy = (this.posy || 0) + y;
	this.style.transform = `translate(${this.posx}px,${this.posy}px)`;
}


function Collides (a,b)
{
	
	if (a===b){return null;}
	const obj1 = a.getBoundingClientRect();
	const obj2 = b.getBoundingClientRect();
	const Overlapped = obj1.left < obj2.right && obj1.right > obj2.left && obj1.top < obj2.bottom && obj1.bottom > obj2.top;
	if (Overlapped != true) {return null;}
	const overlapLeft = obj1.right - obj2.left;  
	const overlapRight = obj2.right - obj1.left;  
	const overlapTop = obj1.bottom - obj2.top;   
	const overlapBottom = obj2.bottom - obj1.top; 

	const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

	if (minOverlap === overlapLeft) return "left";
	if (minOverlap === overlapRight) return "right";
	if (minOverlap === overlapTop) return "above";
	if (minOverlap === overlapBottom) return "below";

}


function GenerateChibi() {
	const Assets = [ 'Koharu','Azusa','Kirino','Neru','Natsu','Mari','Serika','Akane'
	];
	const display = document.getElementById("display");
	const chibi = document.createElement('img');
	const rand = Math.floor(Math.random() * Assets.length)
	chibi.src = `../Assets/chibis/${Assets[rand]}.png`;
	chibi.className = "chibi";
	
	const w = 100;
	const h = 100;
	const vx = 0;
	const vy = 0;
	chibi.style.left = '0px';
	chibi.style.top = '0px';

	const maxw = display.clientWidth - chibi.offsetWidth;
	const maxh = display.clientHeight - chibi.offsetHeight;
	const randomX = Random(0,maxw-100)
	const randomY = Random(0,maxh -100)
	chibi.style.left = `${randomX}px`;
	chibi.style.top = `${randomY}px`;
	display.appendChild(chibi);
	chibi.vx = Math.floor(Math.random()*10) - 5;
	chibi.vy = Math.floor(Math.random()*10) - 5;
	console.log(maxw);
	
	setInterval(()=> {
		
		
		console.log(chibi.posy);
		 const borderX = display.clientWidth - chibi.offsetWidth;
		const borderY = display.clientHeight - chibi.offsetHeight;
		if (chibi.posx <= 0) {
        chibi.posx = 0;
        chibi.vx *= -1;
		} else if (chibi.posx >= borderX) {
			chibi.posx = borderX;
			chibi.vx *= -1;
    	}
		chibi.AddPosition(chibi.vx,chibi.vy);

		 if (chibi.posy <= 0) {
        chibi.posy = 0;
        chibi.vy *= -1;
		} else if (chibi.posy >= borderY) {
			chibi.posy = borderY;
			chibi.vy *= -1;
		}

	},16);

	setTimeout(() => {
		chibi.classList.add("remove");
		chibi.addEventListener("animationend", () => {
			chibi.remove();
		},{once:true});
	}, 3000);

}

const chibi = document.querySelector('img'); 

function Random(min, max) {
  const low = Math.ceil(min);
  const high = Math.floor(max);
  return Math.floor(Math.random() * (high - low + 1)) + low;
}





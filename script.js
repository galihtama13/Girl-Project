// Floating Hearts

const hearts=document.querySelector(".hearts");

setInterval(()=>{

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=Math.random()*25+15+"px";

heart.style.animationDuration=Math.random()*3+5+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

},300);


// Time Together

const startDate=new Date("2026-7-1");

function updateCounter(){

const now=new Date();

const diff=now-startDate;

const days=Math.floor(diff/(1000*60*60*24));

const hours=Math.floor(diff/(1000*60*60)%24);

const mins=Math.floor(diff/(1000*60)%60);

const secs=Math.floor(diff/1000%60);

document.getElementById("time").innerHTML=

`${days} Days ${hours} Hours ${mins} Minutes ${secs} Seconds`;

}

setInterval(updateCounter,1000);


// Surprise Messages

const messages=[

"I Love You ❤️",

"You Are My Sunshine ☀️",

"My Favorite Person 💖",

"Forever With You 🌸",

"You Make My World Beautiful 🥰",

"I'll Always Choose You ❤️"

];

document.getElementById("surpriseBtn").onclick=function(){

let random=messages[Math.floor(Math.random()*messages.length)];

document.getElementById("message").innerHTML=random;

}
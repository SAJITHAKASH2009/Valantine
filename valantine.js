const btn = document.getElementById("magicBtn");
const song = document.getElementById("loveSong");

btn.addEventListener("click", () => {
    song.play();
    heartRain();
});

function heartRain(){
    for(let i=0;i<40;i++){
        createHeart();
    }
}

function createHeart(){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}
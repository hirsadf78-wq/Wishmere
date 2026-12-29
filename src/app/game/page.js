import { InjectStyle } from "../../utils/injectstyle.js"

InjectStyle("/src/app/game/page.css" , "gapePage-style")
export function gamePage(){
    return `
        <section class="game-page">
            <div class="stage" id="stage">
                <div class="world" id="world">
                    <div class="ground" id="ground"></div>
                    <div class="player" id="player"></div>
                </div>
            </div>
        </section>
    `
}


   export function initGamePage(){
    const player = document.getElementById("player");
    const world = document.getElementById("world");
if (!world) return;
if (!player) return;

let px = 500;          // موقعیت افقی
const SPEED = 10;       // سرعت
let camX = 0;

const keys = { left: false, right: false };

// ---------- کیبورد ----------
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft"  || e.key === "a") keys.left  = true;
    if (e.key === "ArrowRight" || e.key === "d") keys.right = true;
    if (e.key.startsWith("Arrow")) e.preventDefault();   // ⭐ صفحه اسکرول نشه
});

document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft"  || e.key === "a") keys.left  = false;
    if (e.key === "ArrowRight" || e.key === "d") keys.right = false;
});

// ---------- منطق ----------
function update() {
    if (keys.left)  px -= SPEED;
    if (keys.right) px += SPEED;

    if (px < 0) px = 0;     
    if (px > 1840)  px = 1840;            // از دنیا بیرون نره

    // دوربین دنبال بازیکن
    camX = px - 650;
    if (camX < 0) camX = 0;
    if (camX > 920) camX = 920;

}

function draw() {
    player.style.left = px + "px";
    world.style.transform = `translateX(${-camX}px)`;
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();
    
}
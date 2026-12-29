import { InjectStyle } from "../../utils/injectstyle.js"

InjectStyle("/src/app/game/page.css", "gapePage-style")

export function gamePage() {
    return `
        <section class="game-page">
            <div class="stage" id="stage">
                <div class="world" id="world">
                    <div class="ground" id="ground"></div>
                    <div class="player hero--idle" id="player"></div>
                </div>
            </div>
        </section>
    `
}

export function initGamePage() {
    const player = document.getElementById("player");
    const world  = document.getElementById("world");
    if (!world)  return;
    if (!player) return;

    let px = 500;             
    const SPEED     = 3;      
    const RUN_SPEED = 8;      
    const CYCLE_PX  = 90;    
    let camX   = 0;
    let facing = 1;            
    let lastDur = 0;

    const keys = { left: false, right: false, run: false };

    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft"  || e.key === "a") keys.left  = true;
        if (e.key === "ArrowRight" || e.key === "d") keys.right = true;
        if (e.key === "Shift") keys.run = true;
        if (e.key.startsWith("Arrow")) e.preventDefault();   
    });

    document.addEventListener("keyup", (e) => {
        if (e.key === "ArrowLeft"  || e.key === "a") keys.left  = false;
        if (e.key === "ArrowRight" || e.key === "d") keys.right = false;
        if (e.key === "Shift") keys.run = false;
    });

    function update() {
        const speed = keys.run ? RUN_SPEED : SPEED;
        let moving = false;

        if (keys.left)  { px -= speed; moving = true; facing = -1; }
        if (keys.right) { px += speed; moving = true; facing = 1;  }

        if (px < 0) px = 0;
        if (px > 1750) px = 1750;           
        player.classList.toggle("hero--walk", moving);
        player.classList.toggle("hero--idle", !moving);

        if (facing === 1) player.classList.remove("hero--left");
        else              player.classList.add("hero--left");

        if (moving) {
            const dur = Math.round((CYCLE_PX / (speed * 60)) * 1000);
            if (dur !== lastDur) {
                lastDur = dur;
                player.style.animationDuration = dur + "ms";
            }
        } else {
            player.style.animationDuration = "";   
        }


        camX = px - 250;
        if (camX < 0)   camX = 0;
        if (camX > 920) camX = 920;
    }

    // ---------- رسم ----------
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


import { InjectStyle } from "../../utils/injectstyle.js";
import { portal , UsePortalEffects } from "./_components/portal.js";

InjectStyle("/src/app/game/page.css", "gapePage-style");

const PLATFORMS = [
    { x: 620, y: 70, w: 160, h: 22 },
    { x: 860, y: 115, w: 150, h: 22 },
    { x: 1120, y: 70, w: 170, h: 22 },
    { x: 1400, y: 110, w: 160, h: 22 },
    { x: 1000, y: 190, w: 460, h: 100 },
];
const portall = [
    {x :1600 }
]

export function gamePage() {
    return `
        <section class="game-page">
            <div class="stage" id="stage">
                <div class="world" id="world">
                    <div class="ground" id="ground"></div>

                    ${PLATFORMS.map(p => `
                        <div class="platform"
                            style="left:${p.x}px;
                            bottom:${40 + p.y - p.h}px;
                            width:${p.w}px;
                            height:${p.h}px">
                        </div>
                    `).join("")}

                    ${portal()}

                    <div class="player hero--idle" id="player"></div>
                </div>
            </div>
        </section>
    `;
}

export function initGamePage() {

    const player = document.getElementById("player");
    const world = document.getElementById("world");

    if (!player || !world) return;

    let px = 500;
    let py = 0;
    let vy = 0;

    let camX = 0;
    let facing = 1;
    let lastDur = 0;

    let onGround = true;

    const SPEED = 5;
    const RUN_SPEED = 8;
    const GRAVITY = 1.3;
    const JUMP_POWER = 20;

    const keys = {
        left: false,
        right: false,
        run: false
    };

    document.addEventListener("keydown", e => {

        if (e.key === "ArrowLeft" || e.key === "a")
            keys.left = true;

        if (e.key === "ArrowRight" || e.key === "d")
            keys.right = true;

        if (e.key === "Shift")
            keys.run = true;

        if (e.key === " " || e.key === "ArrowUp" || e.key === "w") {
            if (onGround) {
                vy = JUMP_POWER;
                onGround = false;
            }
            e.preventDefault();
        }

        if (e.key.startsWith("Arrow"))
            e.preventDefault();
    });

    document.addEventListener("keyup", e => {

        if (e.key === "ArrowLeft" || e.key === "a")
            keys.left = false;

        if (e.key === "ArrowRight" || e.key === "d")
            keys.right = false;

        if (e.key === "Shift")
            keys.run = false;
    });

    function update() {

        const speed = keys.run ? RUN_SPEED : SPEED;
        let moving = false;

        if (keys.left) {
            px -= speed;
            moving = true;
            facing = -1;
        }

        if (keys.right) {
            px += speed;
            moving = true;
            facing = 1;
        }

        px = Math.max(0, Math.min(px, 1750));

        let oldPy = py;

        if (!onGround) {
            vy -= GRAVITY;
            py += vy;
        }

        if (py <= 0) {
            py = 0;
            vy = 0;
            onGround = true;
        }

        if (onGround == false && vy <= 0) {

            for (const p of PLATFORMS) {

                if (
                    px + 115 > p.x &&
                    px + 35 < p.x + p.w &&
                    oldPy >= p.y &&
                    py <= p.y
                ) {

                    py = p.y;
                    vy = 0;
                    onGround = true;
                }
            }
        }

if (onGround == true && py > 0) {

    let standing = false;

    for (const p of PLATFORMS) {

        if (
            px + 115 > p.x &&
            px + 35 < p.x + p.w &&
            py == p.y
        ) {
            standing = true;
        }
    }

    if (standing == false) {
        onGround = false;
    }
}

        player.classList.toggle("hero--jump", !onGround);
        player.classList.toggle("hero--walk", onGround && moving);
        player.classList.toggle("hero--idle", onGround && !moving);

        player.classList.toggle("hero--left", facing === -1);

        if (onGround && moving) {

            let dur = Math.round(90 / (speed * 60) * 1000);

            if (dur !== lastDur) {
                lastDur = dur;
                player.style.animationDuration = dur + "ms";
            }

        } else {
            lastDur = 0;
            player.style.animationDuration = "";
        }

        camX = Math.max(0, Math.min(px - 250, 920));
    }

    function draw() {

        player.style.left = px + "px";
        player.style.bottom = (40 + py) + "px";

        world.style.transform = `translateX(${-camX}px)`;
    }

    function loop() {
        update();
        draw();
        requestAnimationFrame(loop);
    }

    loop();
    UsePortalEffects(portall.x,40);
}

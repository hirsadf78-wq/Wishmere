import { InjectStyle } from "../../utils/injectstyle.js";
import { Alert, showAlert } from "./_components/Alert/Alert.js";
import { portal, UsePortalEffects } from "./_components/portal.js";
import { navigation } from "../../router.js";
import { LevelPage, initLevelPage } from "../levelPage/page.js";
import { playSfx } from "../../utils/sfx.js";
InjectStyle("/src/app/game/page.css", "gapePage-style");

let currentLevelId = 1;

export function setLevel(id) {
    currentLevelId = id;
}

let level = null;

export async function gamePage() {

    const res = await fetch("/src/mock/levels.json");
    const allLevels = await res.json();

    level = allLevels[0];

    for (let i = 0; i < allLevels.length; i++) {
        if (allLevels[i].id == currentLevelId) {
            level = allLevels[i];
        }
    }

    let worldWidth = 1900;
    if (level.worldWidth) {
        worldWidth = level.worldWidth;
    }

    let map = "MAP/map-final-540.png";
    if (level.map) {
        map = level.map;
    }

    let gy = 40;
    if (level.ground) {
        gy = level.ground.height;
    }

    let platforms = [];
    if (level.platforms) {
        platforms = level.platforms;
    }

    let platformHtml = "";

    for (let i = 0; i < platforms.length; i++) {

        const p = platforms[i];

        platformHtml += '<div class="platform" style="left:' + p.x + 'px; bottom:' + (gy + p.y - p.h) + 'px; width:' + p.w + 'px; height:' + p.h + 'px"></div>';
    }

    return `
        <section class="game-page">
            <div class="stage" id="stage">
                <div class="world" id="world" style="width:${worldWidth}px; background-image:url('/src/assets/img/${map}'); background-size:auto 540px; background-repeat:repeat-x;">
                    <div class="ground" id="ground" style="height:${gy}px"></div>

                    ${platformHtml}

                    ${portal()}

                    <div class="player hero--idle" id="player"></div>
                </div>
            </div>
            ${Alert()}
        </section>
    `;
}

export function initGamePage() {

    const player = document.getElementById("player");
    const world = document.getElementById("world");

    if (!player || !world) return;

    let gy = 40;
    if (level.ground) {
        gy = level.ground.height;
    }

    let worldWidth = 1900;
    if (level.worldWidth) {
        worldWidth = level.worldWidth;
    }

    let platforms = [];
    if (level.platforms) {
        platforms = level.platforms;
    }

    let portalX = 1700;
    let portalW = 200;
    let portalH = 200;

    if (level.portal) {
        portalX = level.portal.x;
        portalW = level.portal.w;
        portalH = level.portal.h;
    }

    let px = 500;
    if (level.start) {
        px = level.start;
    }

    let py = 0;
    let vy = 0;
    let camX = 0;
    let facing = 1;
    let lastDur = 0;
    let onGround = true;
    let won = false;

    const SPEED = 8;
    const RUN_SPEED = 10;
    const GRAVITY = 1.5;
    const JUMP_POWER = 19;

    const keys = {
        left: false,
        right: false,
        run: false
    };

    document.addEventListener("keydown", e => {

        if (e.key === "ArrowLeft" || e.key === "a") {
            keys.left = true;
        }

        if (e.key === "ArrowRight" || e.key === "d") {
            keys.right = true;
        }

        if (e.key === "Shift") {
            keys.run = true;
        }

        if (e.key === " " || e.key === "ArrowUp" || e.key === "w") {
            if (onGround) {
                vy = JUMP_POWER;
                playSfx("jump", 0.25);
                onGround = false;
            }
            e.preventDefault();
        }

        if (e.key.startsWith("Arrow")) {
            e.preventDefault();
        }
    });

    document.addEventListener("keyup", e => {

        if (e.key === "ArrowLeft" || e.key === "a") {
            keys.left = false;
        }

        if (e.key === "ArrowRight" || e.key === "d") {
            keys.right = false;
        }

        if (e.key === "Shift") {
            keys.run = false;
        }
    });

    function update() {

        let speed = SPEED;
        if (keys.run) {
            speed = RUN_SPEED;
        }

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

        if (px < 0) {
            px = 0;
        }

        if (px > worldWidth - 150) {
            px = worldWidth - 150;
        }

        const oldPy = py;

        if (onGround == false) {
            vy -= GRAVITY;
            py += vy;
        }

        if (py <= 0) {
            py = 0;
            vy = 0;
            onGround = true;
        }

        if (onGround == false && vy <= 0) {

            for (let i = 0; i < platforms.length; i++) {

                const p = platforms[i];

                if (px + 115 > p.x && px + 35 < p.x + p.w && oldPy >= p.y && py <= p.y) {
                    py = p.y;
                    vy = 0;
                    onGround = true;
                }
            }
        }

        if (onGround == true && py > 0) {

            let standing = false;

            for (let i = 0; i < platforms.length; i++) {

                const p = platforms[i];

                if (px + 115 > p.x && px + 35 < p.x + p.w && py == p.y) {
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

         player.addEventListener("animationiteration", () => {

            if (player.classList.contains("hero--walk")) {
                playSfx("step", 0.15);
            }
        });

        if (px >= portalX && px <= portalX + portalW - 100 && py <= gy) {
            px = portalX;
            won = true;
            player.style.opacity = 0;
            
            playSfx("win", 0.35);
            showAlert("YOU WIN", "LEVEL " + level.id + " COMPLETE");
        }

        camX = px - 250;

        if (camX < 0) {
            camX = 0;
        }

        if (camX > worldWidth - 960) {
            camX = worldWidth - 960;
        }
    }

    function draw() {

        player.style.left = px + "px";
        player.style.bottom = (gy + py) + "px";

        world.style.transform = `translateX(${-camX}px)`;
    }

    function loop() {

        if (!won) {
            update();
        }

        draw();

        requestAnimationFrame(loop);
    }

    UsePortalEffects({
        x: portalX,
        y: gy,
        w: portalW,
        h: portalH
    });

    const nextBtn = document.getElementById("alert-next");
    const menuBtn = document.getElementById("alert-menu");

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            setLevel(level.id + 1);
            navigation(gamePage, initGamePage);
        });
    }

    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            navigation(LevelPage, initLevelPage);
        });
    }


   

    loop();
}

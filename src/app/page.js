import { secn } from "../components/secn/secn.js";
import{ showNgame,useShowgameeffects } from "./_components/showNgame.js";
import { navigation } from "../router.js";
import { gamePage , initGamePage } from "./game/page.js";
import { LevelPage , initLevelPage} from "./levelPage/page.js";
import { getMusic } from "../utils/music.js";


 let bgData = [];

export async function LandingPage() {


    const getBg = await fetch("/src/mock/bg.json");
     bgData = await getBg.json();

    return `
        <section class="secn addStyle">
            ${showNgame()}
        </section>
    `;
}

export function initLandingPageEffects() {
    secn(bgData[0].bg, "secn");

    const music = getMusic();   
    
    let started = false;
    function goToGame() {
        if (started) return;
        started = true;
        music.play();
        navigation(LevelPage, initLevelPage);
    }
    document.addEventListener("click", goToGame, { once: true });
    document.addEventListener("keydown", goToGame, { once: true });
}
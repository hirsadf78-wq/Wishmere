import { secn } from "../components/secn/secn.js";
import{ showNgame,useShowgameeffects } from "./_components/showNgame.js";
import { navigation } from "../router.js";

 let bgData = [];

export async function LandingPage() {
    const getBg = await fetch("/src/mock/bg.json");
     bgData = await getBg.json();

    return `
        <section class="secn">
            ${showNgame()}
        </section>
    `;
}
navigation(LandingPage,initLandingPageEffects)

export function initLandingPageEffects() {
    secn(bgData[0].bg);
    useShowgameeffects();
}
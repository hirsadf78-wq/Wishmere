import { backbutton , UsebackbuttonEffect} from "../../components/backbutton/backbutton.js";
import { levelB } from "../../components/levelButton/levelB.js";
import { secn } from "../../components/secn/secn.js"
import { navigation } from "../../router.js";
import { InjectStyle } from "../../utils/injectstyle.js";
import { initGamePage, gamePage, setLevel } from "../game/page.js";
import { initLandingPageEffects, LandingPage } from "../page.js";

InjectStyle("/src/app/levelPage/page.css" , "level_page")

let levels = [];
let bg =[];

export async function LevelPage(){

    const getLevels = await fetch("/src/mock/levels.json")
    levels = await getLevels.json();

    const getBg= await fetch("/src/mock/bg.json")
    bg = await getBg.json();

    return`
        <section class="LevelPage__bg addStyle">
            <section  class="level-holder">
                ${
                    levels.map(lv => levelB(lv)).join('')

                }

            </section>
            ${backbutton()}

        </section>

    `
}


export function initLevelPage(){
    UsebackbuttonEffect(LandingPage,initLandingPageEffects);
    secn(bg[1].bg,"LevelPage__bg")

    document.addEventListener("click", e => {

    const card = e.target.closest(".level-card");
    if (!card) return;

    const id = card.getAttribute("data-level");

    if (id) {
        setLevel(Number(id));
        navigation(gamePage, initGamePage);
    }
});

   
}
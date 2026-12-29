
import { gamePage,initGamePage} from "./app/gamePage/page.js";
import {LandingPage,initLandingPageEffects} from "./app/page.js";

import { UseInjectStyle } from "./utils/useinjecstyle.js";

const root = document.getElementById("root");

let sec = gamePage;
let init = initGamePage;

async function  routerPipeline() {

    UseInjectStyle();
    
    root.innerHTML = await sec();

   await init();
}

export function navigation(secc,initi){
    sec = secc;
    init = initi;
    routerPipeline();

}

document.addEventListener("DOMContentLoaded", () => {
    routerPipeline();
});
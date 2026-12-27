
import {LandingPage,initLandingPageEffects} from "./app/page.js";

import { UseInjectStyle } from "./utils/useinjecstyle.js";

const root = document.getElementById("root");

async function  routerPipeline() {

    UseInjectStyle();

    root.innerHTML = await LandingPage();

   await initLandingPageEffects();
}

document.addEventListener("DOMContentLoaded", () => {
    routerPipeline();
});
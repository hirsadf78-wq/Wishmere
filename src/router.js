
import {LandingPage,initLandingPageEffects} from "./app/page.js";

import { UseInjectStyle } from "./utils/useinjecstyle.js";

const root = document.getElementById("root");

function routerPipeline() {

    UseInjectStyle();

    root.innerHTML = LandingPage();

    initLandingPageEffects();
}

document.addEventListener("DOMContentLoaded", () => {
    routerPipeline();
});
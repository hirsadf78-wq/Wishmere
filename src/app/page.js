import { secn } from "../components/secn/secn.js";
const getBg =  await fetch("/src/mock/bg.json");
const bgData = await getBg.json();


export  function LandingPage(){

    return`
        <div class="secn"> 
            fdfdh
        </div>
    `
}

export function initLandingPageEffects(){
    secn(bgData[0].bg)
    UseInjectStyle()
}
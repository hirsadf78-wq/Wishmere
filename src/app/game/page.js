import { InjectStyle } from "../../utils/injectstyle.js"

InjectStyle("/src/app/gamePage/page.css" , "gapePage-style")
export function gamePage(){
    return `
        <section class="game-page">
            <canvas id="game-canvas" width="960" height="540"></canvas>
        </section>
    `
}


   export function initGamePage(){

    
}
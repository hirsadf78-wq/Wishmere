import { navigation } from "../../router.js";
import { InjectStyle } from "../../utils/injectstyle.js";
import { gamePage , UseGameEffects } from "../gamePage/page.js";


InjectStyle("src/app/_components/showgame.css","show-game-css");

export function showNgame() {


    return `
        <div class="showNgame">
            <div class="start-game">
                Press any Button
            </div>


        </div>
    `
}  


export function useShowgameeffects() {

    
}



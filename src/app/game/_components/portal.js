import { InjectStyle } from "../../../utils/injectstyle.js"

InjectStyle("/src/app/game/_components/portal.css" , "portal_style")
export function portal(){
    return`
        <div class="portal">
        
        </div> 
    `
}

export function UsePortalEffects(x,h){
    const portal = document.querySelector(".portal");

    portal.style.left = `${x}px`;
     portal.style.bottom = `${h}px`;


}


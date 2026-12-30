import { InjectStyle } from "../../../utils/injectstyle.js"

InjectStyle("/src/app/game/_components/portal.css" , "portal_style")
export function portal(){
    return`
        <div class="portal">
        
        </div> 
    `
}

export function UsePortalEffects(props){
    const portal = document.querySelector(".portal");

     portal.style.left = `${props.x}px`;
     portal.style.bottom = `${props.y}px`;
     portal.style.height = `${props.h}px`;
     portal.style.width = `${props.w}px`;


}


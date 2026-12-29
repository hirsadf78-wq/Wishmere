import { navigation } from "../../router.js";
import { InjectStyle } from "../../utils/injectstyle.js";

InjectStyle("/src/components/backbutton/backbutton.css" , "Back__button-style")
export function backbutton(){
    return`
         <button class="levels__back">← BACK</button>
    `
}

export function UsebackbuttonEffect(page,init){
   const backB = document.querySelector(".levels__back");

   backB.addEventListener("click" , () => {
        navigation(page,init)
   })
}
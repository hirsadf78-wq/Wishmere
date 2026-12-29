import { secn } from "../../components/secn/secn.js"

let levels = [];
let bg =[];
export async function LevelPage(){
    const getLevels = await fetch("/src/mock/levels.json")
    levels = getLevels.json();

    const getBg= await fetch("/src/mock/bg.json")
    bg = getBg.json();

    return`
        <section class="secn">

        </section>

    `
}


export function initLevelPage(){
    secn(bg[0].bg)
}
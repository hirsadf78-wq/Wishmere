import { secn } from "../../components/secn/secn.js"

let levels = [];
let bg =[];
export async function LevelPage(){
    const getLevels = await fetch("/src/mock/levels.json")
    levels = getLevels.json()

    const getbg= await fetch("/src/mock/bg.json")
    bg = getbg.json()

    return`
        <section class="level-page">

        </section>

    `
}


export function initLevelpage(){
    secn(bg[0].bg)
}
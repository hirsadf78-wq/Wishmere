import { InjectStyle } from "../../utils/injectstyle.js"

export function levelB(PROPS){
    InjectStyle("/src/components/levelButton/levelB.css" , "Level__button")
    return`
         <button
            class="level-card ${PROPS.unlocked ? "" : "is-locked"} ${PROPS.done ? "is-done" : ""}"
            data-level="${PROPS.id}"
            data-unlocked="${PROPS.unlocked}"
            ${PROPS.unlocked ? "" : "disabled"}
        >
            <span class="level-card__num">${PROPS.id}</span>
            <span class="level-card__name">${PROPS.name}</span>
            ${PROPS.done ? '<span class="level-card__badge">✓</span>' : ""}
            ${PROPS.unlocked ? "" : '<span class="level-card__lock">🔒</span>'}
        </button>
    
    `
}
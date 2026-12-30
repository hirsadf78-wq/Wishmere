import { InjectStyle } from "../../../../utils/injectstyle.js"

InjectStyle("/src/app/game/_components/Alert/alert.css", "alertt__style")

export function Alert(props) {
    return `
        <div class="alert" id="alert">
            <div class="alert__box">
                <h2 class="alert__title" id="alert-title">YOU are a  ${props.isWin ? "winner" : "loser"}</h2>
                <p class="alert__text" id="alert-text">LEVEL ${props.level} </p>
            </div>
        </div>
    `
}

export function showAlert() {

}
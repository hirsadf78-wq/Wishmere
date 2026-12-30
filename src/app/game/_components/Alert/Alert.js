import { InjectStyle } from "../../../../utils/injectstyle.js"

InjectStyle("/src/app/game/_components/Alert/alert.css", "alertt__style")

export function Alert() {
    return `
        <div class="alert" id="alert">
            <div class="alert__box">
                <h2 class="alert__title" id="alert-title">YOU WIN</h2>
                <p class="alert__text" id="alert-text">LEVEL 1</p>

                <div class="alert__buttons">
                    <button class="alert__btn" id="alert-menu">LEVELS</button>
                    <button class="alert__btn" id="alert-next">NEXT</button>
                </div>
        </div>
    `
}

export function showAlert(title, text) {
    const alert = document.getElementById("alert");
    if (!alert) return;

    document.getElementById("alert-title").textContent = title;
    document.getElementById("alert-text").textContent  = text;
    alert.classList.add("is-open");
}
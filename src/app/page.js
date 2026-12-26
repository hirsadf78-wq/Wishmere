import { secn } from "../components/secn/secn.js";

const getBg = await fetch("/src/mock/bg.json");
const bgData = await getBg.json();

export function LandingPage() {
    return `
        <section class="secn">
            <h1>WISHMERE</h1>
        </section>
    `;
}

export function initLandingPageEffects() {
    secn(bgData[0].bg);
}
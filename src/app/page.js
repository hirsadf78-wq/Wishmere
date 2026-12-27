import { secn } from "../components/secn/secn.js";

 let bgData = [];

export async function LandingPage() {
    const getBg = await fetch("/src/mock/bg.json");
     bgData = await getBg.json();

    return `
        <section class="secn">
            <h1>WISHMERE</h1>
        </section>
    `;
}

export function initLandingPageEffects() {
    secn(bgData[0].bg);
}
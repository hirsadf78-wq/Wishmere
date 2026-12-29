export function secn(bg,classSection) {

    const section = document.querySelector(`.${classSection}`);

    if (!section) return;

    section.style.backgroundImage =
        `url("/src/assets/img/${bg}")`;
}
export function secn(bg) {

    const section = document.querySelector(".secn");

    if (!section) return;

    section.style.backgroundImage =
        `url("/src/assets/img/${bg}")`;
}
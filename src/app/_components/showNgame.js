import { InjectStyle } from "../../utils/injectstyle.js";

InjectStyle("src/app/_components/showgame.css","show-game-css");

export function showNgame() {


    return `
        <div class="showNgame">
            <div class="start-game">
                Press any Button
            </div>


        </div>
    `
}  


export function useShowgameeffects() {

    const music = new Audio(
        "/assets/music/instrumental_gta_san_andreas.mp3"
    );

    music.volume = 0.5;
    music.loop = true;

    music.play().catch(error => {
        console.error("Music playback failed:", error);
    });

}



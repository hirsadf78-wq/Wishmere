let music = null;

export function getMusic() {
    if (!music) {                        
        music = new Audio("/src/assets/music/instrumental_gta_san_andreas.mp3");
        music.volume = 0.2;
        music.loop = true;
        music.currentTime = 15;   
          }
    return music;
}
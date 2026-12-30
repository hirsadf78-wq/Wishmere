const sounds = {};

function getSound(name, volume) {
    if (!sounds[name]) {
        sounds[name] = new Audio("/src/assets/sfx/" + name + ".wav");
        sounds[name].volume = volume;
    }
    return sounds[name];
}

export function playSfx(name, volume) {

    if (!volume) {
        volume = 0.3;
    }

    const sound = getSound(name, volume);
    sound.currentTime = 0;
    sound.play();
}
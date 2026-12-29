import { InjectStyle } from "../../utils/injectstyle.js"

InjectStyle("/src/app/gamePage/page.css" , "gapePage-style")
export function gamePage(){
    return `
        <section class="game-page">
            <canvas id="game-canvas" width="960" height="540"></canvas>
        </section>
    `
}


   export function initGamePage(){

    // ۱. بوم و قلم‌مو رو بگیر
    const canvas = document.getElementById("game-canvas");
    if (!canvas) return;                    // ← محافظ: اگه canvas نبود، ادامه نده
    const ctx = canvas.getContext("2d");
    const W = canvas.width;                 // 960
    const H = canvas.height;                // 540

    function update(){
        // منطق بازی — بعداً پرش می‌کنیم
    }

    function render(){
        // ✅ آسمون
        ctx.fillStyle = "#4a90d9";
        ctx.fillRect(0, 0, W, H);

        // 👉 تو بنویس: زمین سبز از y=400 تا پایین
        // ctx.fillStyle = "?";
        // ctx.fillRect(?, ?, ?, ?);
    }

    function loop(){
        update();
        render();
        requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
}
const words = ["Hello, Cameron...", "I Have to Ask You...", "A Really Important Question...", "I hope you say yes :)"];
const totalDuration = 4000;
let index = 0;

const wordDiv = document.getElementById("word");
const resultDiv = document.getElementById("result");
const yesBtn = document.getElementById("yesBtn");
const image = document.getElementById("mainImage");

let yesWidth = 120;
let yesHeight = 50;

function showNextWord() {
    if (index >= words.length) {
        wordDiv.style.display = "none";
        resultDiv.style.display = "block";
        return;
    }

    wordDiv.textContent = words[index];
    wordDiv.style.animation = "none";
    wordDiv.offsetHeight;
    wordDiv.style.animation = `slideFade ${totalDuration}ms ease forwards`;

    index++;
    setTimeout(showNextWord, totalDuration);
}

function handleNo() {
    yesWidth += 50;
    yesHeight += 50;
    yesBtn.style.width = yesWidth + "px";
    yesBtn.style.height = yesHeight + "px";
}

/* 🎉 YES CLICK */
function handleYes() {
    image.src = "kingBob.jpg";
    document.querySelector(".buttons").style.display = "none";

    document.getElementById("questionText").textContent = "YAY!!! 🎉";


    // 🎉 Confetti burst from multiple sides
    const duration = 10000;
    const end = Date.now() + duration;

    const colors = ['#ff0a54', '#ff69b4', '#ff0a54', '#ff69b4', '#ff0a54'];

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
        });

        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
        });

        confetti({
            particleCount: 5,
            angle: 90,
            spread: 55,
            origin: { x: Math.random(), y: 0 },
            colors: colors
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}


window.onload = showNextWord;
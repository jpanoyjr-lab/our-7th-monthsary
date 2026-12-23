
function openLetter() {
    let letter = document.getElementById("letter");

    letter.style.display = "block";

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function showSurprise() {
    document.getElementById("surprise").innerHTML =
        "Mwaaaaa! 😘💋 Sending you unlimited kisses and hugs! I LOVE YOU SO MUCH, BABY! 💙";

    createHearts();
}

function createHearts() {
    for (let i = 0; i < 20; i++) {
        let heart = document.createElement("div");

        heart.innerHTML = "💙";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        heart.style.fontSize = "25px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "999";

        document.body.appendChild(heart);

        heart.animate([
            { transform: "translateY(0)", opacity: 1 },
            { transform: "translateY(-100vh)", opacity: 0 }
        ], {
            duration: 2500,
            easing: "ease-out"
        });

        setTimeout(() => heart.remove(), 2500);
    }
}

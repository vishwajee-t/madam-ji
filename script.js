const box = document.getElementById("contentBox");

function showMessage() {
    box.innerHTML = `
    <h2>💌 Love Letter</h2>
    <p>
    My Love,<br><br>
    You make my life brighter every day.
    Your smile is my favorite view,
    and your happiness means everything to me. ❤️
    </p>`;
}

function showReason() {
    box.innerHTML = `
    <h2>🌹 Why I Love You</h2>
    <p>
    ❤️ Your smile<br>
    ❤️ Your kindness<br>
    ❤️ Your caring nature<br>
    ❤️ The way you understand me<br>
    ❤️ Everything about you
    </p>`;
}

function showPromise() {
    box.innerHTML = `
    <h2>💍 My Promise</h2>
    <p>
    I promise to respect you,<br>
    support you,<br>
    care for you,<br>
    and always be honest with you. ❤️
    </p>`;
}

function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.animationDuration = (Math.random() * 4 + 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 300);
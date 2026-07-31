/* ==========================================
   SCREEN NAVIGATION
========================================== */

const screens = {
    intro: document.getElementById("intro-screen"),
    wheel: document.getElementById("wheel-screen"),
    reward: document.getElementById("reward-screen"),
    apology: document.getElementById("apology-screen"),
    love: document.getElementById("love-screen"),
    ending: document.getElementById("ending-screen")
};

const progressContainer =
    document.getElementById("progress-container");

const progressDots =
    document.querySelectorAll(".progress-dot");

const progressText =
    document.getElementById("progress-text");


const progressMessages = [
    "just getting started 💙",
    "let's see what you get 👀",
    "choose wisely hehe 🎁",
    "okay... now forgive Lino 🥺",
    "one last question... 💙"
];


function showScreen(screen, step = 0) {

    Object.values(screens).forEach((item) => {

        if (item) {
            item.classList.remove("active");
        }

    });


    if (screen) {
        screen.classList.add("active");
    }


    if (step > 0) {

        progressContainer.classList.add("visible");

        progressDots.forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === step - 1
            );

        });


        progressText.textContent =
            progressMessages[step - 1];

    } else {

        progressContainer.classList.remove("visible");

    }

}


/* ==========================================
   INTRO
========================================== */

const enterButton =
    document.getElementById("enter-btn");


enterButton.addEventListener("click", () => {

    enterButton.disabled = true;

    enterButton.style.transform =
        "scale(0.94)";


    setTimeout(() => {

        showScreen(
            screens.wheel,
            1
        );

    }, 220);

});


/* ==========================================
   WHEEL
========================================== */

const wheel =
    document.getElementById("wheel");

const spinButton =
    document.getElementById("spin-btn");

const wheelResult =
    document.getElementById("wheel-result");

const prizeText =
    document.getElementById("prize-text");

const wheelContinue =
    document.getElementById("wheel-continue");


const prizes = [
    "₱200",
    "₱400",
    "₱600",
    "₱800",
    "₱1,000"
];


let wheelRotation = 0;
let hasSpun = false;


spinButton.addEventListener("click", () => {

    if (hasSpun) {
        return;
    }


    hasSpun = true;

    spinButton.disabled = true;

    spinButton.style.opacity =
        "0.5";


    /*
        Pick a random prize.
    */

    const selectedIndex =
        Math.floor(
            Math.random() *
            prizes.length
        );


    /*
        Each section = 72 degrees.
    */

    const sectionCenter =
        selectedIndex * 72 + 36;


    /*
        Five complete rotations
        + rotation needed to put
        the selected prize at top.
    */

    const rotations =
        5 * 360;

    const finalRotation =
        rotations +
        (360 - sectionCenter);


    wheelRotation +=
        finalRotation;


    wheel.style.transform =
        `rotate(${wheelRotation}deg)`;


    setTimeout(() => {

        prizeText.textContent =
            `YOU GOT ${prizes[selectedIndex]}!!! 💙`;


        wheelResult.classList.add("show");


        createConfetti(28);


        wheelContinue.classList.remove(
            "hidden"
        );

    }, 4400);

});


wheelContinue.addEventListener(
    "click",
    () => {

        showScreen(
            screens.reward,
            2
        );

    }
);


/* ==========================================
   REWARD SELECTION
========================================== */

const rewardOptions =
    document.querySelectorAll(
        ".reward-option"
    );

const rewardContinue =
    document.getElementById(
        "reward-continue"
    );

const selectionMessage =
    document.getElementById(
        "selection-message"
    );


let selectedReward = null;


rewardOptions.forEach((option) => {

    option.addEventListener(
        "click",
        () => {

            rewardOptions.forEach(
                (item) => {

                    item.classList.remove(
                        "selected"
                    );

                }
            );


            option.classList.add(
                "selected"
            );


            selectedReward =
                option.dataset.reward;


            selectionMessage.textContent =
                `Oooooh... ${selectedReward} 👀💙`;


            rewardContinue.disabled =
                false;


            rewardContinue.classList.remove(
                "disabled"
            );

        }
    );

});


rewardContinue.addEventListener(
    "click",
    () => {

        if (!selectedReward) {
            return;
        }


        createConfetti(15);


        showScreen(
            screens.apology,
            3
        );

    }
);


/* ==========================================
   APOLOGY / ESCAPING BUTTON
========================================== */

const apologyCard =
    document.getElementById(
        "apology-card"
    );

const noButton =
    document.getElementById(
        "no-btn"
    );

const forgiveButton =
    document.getElementById(
        "forgive-btn"
    );

const noMessage =
    document.getElementById(
        "no-message"
    );


const funnyMessages = [
    "nope 😭",
    "nice try",
    "nuh uh 💀",
    "try again 👀",
    "hehe no 💙",
    "absolutely not",
    "you thought 😭",
    "Lino says NO to your NO"
];


function moveNoButton() {

    noButton.classList.add(
        "escaping"
    );


    const cardRect =
        apologyCard.getBoundingClientRect();

    const buttonRect =
        noButton.getBoundingClientRect();


    /*
        Keep it safely inside
        the apology card.
    */

    const padding = 12;


    const availableWidth =
        cardRect.width -
        buttonRect.width -
        padding * 2;


    const availableHeight =
        cardRect.height -
        buttonRect.height -
        padding * 2;


    const randomX =
        padding +
        Math.random() *
        Math.max(
            0,
            availableWidth
        );


    const randomY =
        padding +
        Math.random() *
        Math.max(
            0,
            availableHeight
        );


    noButton.style.left =
        `${randomX}px`;

    noButton.style.top =
        `${randomY}px`;


    noButton.style.transform =
        `rotate(${
            Math.random() * 12 - 6
        }deg)`;


    noButton.textContent =
        funnyMessages[
            Math.floor(
                Math.random() *
                funnyMessages.length
            )
        ];


    noMessage.textContent =
        "the button has developed free will 😭";
}


/*
    Desktop
*/

noButton.addEventListener(
    "pointerenter",
    moveNoButton
);


/*
    Mobile
*/

noButton.addEventListener(
    "touchstart",
    (event) => {

        event.preventDefault();

        moveNoButton();

    },
    {
        passive: false
    }
);


/*
    Backup
*/

noButton.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        moveNoButton();

    }
);


/* ==========================================
   FORGIVEN
========================================== */

forgiveButton.addEventListener(
    "click",
    () => {

        forgiveButton.textContent =
            "YAYYYY 💙";


        createConfetti(35);


        setTimeout(() => {

            showScreen(
                screens.love,
                4
            );

        }, 700);

    }
);


/* ==========================================
   LOVE METER
========================================== */

const loveSlider =
    document.getElementById(
        "love-slider"
    );

const loveValue =
    document.getElementById(
        "love-value"
    );

const loveProgress =
    document.getElementById(
        "love-progress"
    );

const loveReaction =
    document.getElementById(
        "love-reaction"
    );

const loveMessage =
    document.getElementById(
        "love-message"
    );

const loveIcon =
    document.getElementById(
        "love-icon"
    );

const loveContinue =
    document.getElementById(
        "love-continue"
    );


let celebrated100 = false;


function updateLoveMeter() {

    const value =
        Number(loveSlider.value);


    loveValue.textContent =
        value;


    loveProgress.style.width =
        `${value}%`;


    /*
        0 - 20
    */

    if (value <= 20) {

        loveReaction.textContent =
            "😭 THAT'S IT?!";

        loveMessage.textContent =
            "Lino is crying in the corner 😭";

        loveIcon.textContent =
            "😭";

    }


    /*
        21 - 40
    */

    else if (value <= 40) {

        loveReaction.textContent =
            "🥺 okay...";

        loveMessage.textContent =
            "We're getting somewhere... hopefully 🥺";

        loveIcon.textContent =
            "🥺";

    }


    /*
        41 - 60
    */

    else if (value <= 60) {

        loveReaction.textContent =
            "👀 hmmmm";

        loveMessage.textContent =
            "Interesting answer... very interesting 👀";

        loveIcon.textContent =
            "👀";

    }


    /*
        61 - 80
    */

    else if (value <= 80) {

        loveReaction.textContent =
            "😳 OH???";

        loveMessage.textContent =
            "Okay okay, I see you 😳";

        loveIcon.textContent =
            "😳";

    }


    /*
        81 - 99
    */

    else if (value < 100) {

        loveReaction.textContent =
            "🥰 AWWWW";

        loveMessage.textContent =
            "Now we're talking 🥰💙";

        loveIcon.textContent =
            "🥰";

    }


    /*
        EXACTLY 100
    */

    else {

        loveReaction.textContent =
            "100%?!?!?!";

        loveMessage.textContent =
            "I KNEW IT 😭💙";

        loveIcon.textContent =
            "💙";


        loveContinue.classList.remove(
            "hidden"
        );


        if (!celebrated100) {

            celebrated100 = true;

            createConfetti(55);

        }

    }

}


loveSlider.addEventListener(
    "input",
    updateLoveMeter
);


loveContinue.addEventListener(
    "click",
    () => {

        createConfetti(75);


        setTimeout(() => {

            showScreen(
                screens.ending,
                5
            );

        }, 300);

    }
);


/* ==========================================
   CONFETTI
========================================== */

function createConfetti(
    amount = 30
) {

    const container =
        document.getElementById(
            "confetti-container"
        );


    const symbols = [
        "💙",
        "♡",
        "✦",
        "✧",
        "✨",
        "💫"
    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const piece =
            document.createElement(
                "span"
            );


        piece.className =
            "confetti";


        piece.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        piece.style.left =
            `${Math.random() * 100}%`;


        piece.style.animationDelay =
            `${Math.random() * 0.7}s`;


        piece.style.fontSize =
            `${14 + Math.random() * 18}px`;


        container.appendChild(
            piece
        );


        setTimeout(
            () => {

                piece.remove();

            },
            3500
        );

    }

}


/* ==========================================
   START
========================================== */

showScreen(
    screens.intro,
    0
);
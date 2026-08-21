/* =========================
   ELEMENTS
========================= */

const introScreen =
    document.getElementById("introScreen");

const openButton =
    document.getElementById("openInvitation");

const music =
    document.getElementById("weddingMusic");

const musicButton =
    document.getElementById("musicButton");


/* =========================
   OPEN INVITATION + MUSIC
========================= */

let musicPlaying = false;

openButton.addEventListener("click", function () {

    /*
        نخفي شاشة البداية
    */

    introScreen.classList.add("hide");


    /*
        مهم جدًا:
        تشغيل الموسيقى مباشرة داخل click
        بدل setTimeout
        لأن المتصفح ممكن يمنع الصوت
        لو التشغيل حصل بعد فترة.
    */

    startMusic();

});


/* =========================
   MUSIC
========================= */

function startMusic() {

    if (!music) {
        return;
    }

    music.volume = 0.7;

    const playPromise =
        music.play();

    if (playPromise !== undefined) {

        playPromise
            .then(function () {

                musicPlaying = true;

                musicButton.innerText = "❚❚";

            })
            .catch(function (error) {

                console.log(
                    "Music could not start:",
                    error
                );

                musicPlaying = false;

                musicButton.innerText = "♫";

            });

    }

}


/*
    زر تشغيل / إيقاف الموسيقى
*/

musicButton.addEventListener(
    "click",
    function () {

        if (!music) {
            return;
        }


        if (music.paused) {

            music.play()
                .then(function () {

                    musicPlaying = true;

                    musicButton.innerText = "❚❚";

                })
                .catch(function (error) {

                    console.log(
                        "Music could not start:",
                        error
                    );

                });

        } else {

            music.pause();

            musicPlaying = false;

            musicButton.innerText = "♫";

        }

    }
);


/* =========================
   COUNTDOWN
========================= */

/*
    27 أغسطس 2026
    الساعة 10 مساءً

    JavaScript:
    أغسطس = 7
*/

const weddingDate =
    new Date(
        2026,
        7,
        27,
        22,
        0,
        0
    ).getTime();


function updateCountdown() {

    const now =
        new Date().getTime();

    const difference =
        weddingDate - now;


    /*
        لو وقت الفرح وصل
    */

    if (difference <= 0) {

        document.getElementById("days").innerText =
            "00";

        document.getElementById("hours").innerText =
            "00";

        document.getElementById("minutes").innerText =
            "00";

        document.getElementById("seconds").innerText =
            "00";

        document.getElementById("countdownMessage").innerText =
            "الليلة ليلتنا ❤️";

        return;

    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (
                difference %
                (1000 * 60 * 60 * 24)
            )
            /
            (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (
                difference %
                (1000 * 60 * 60)
            )
            /
            (1000 * 60)
        );


    const seconds =
        Math.floor(
            (
                difference %
                (1000 * 60)
            )
            /
            1000
        );


    document.getElementById("days").innerText =
        String(days).padStart(2, "0");


    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");


    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");


    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");

}


/*
    تشغيل أول مرة
*/

updateCountdown();


/*
    تحديث كل ثانية
*/

setInterval(
    updateCountdown,
    1000
);


/* =========================
   WHATSAPP
========================= */

const phone =
    "201270948873";


const message =
    "السلام عليكم ❤️%0A%0A" +
    "أؤكد حضوري فرح محمود وشهد%0A" +
    "الخميس 27 أغسطس 2026%0A" +
    "الساعة 10 مساءً%0A%0A" +
    "مبروك للعروسين ❤️";


const whatsappURL =
    "https://wa.me/" +
    phone +
    "?text=" +
    message;


const whatsappButton =
    document.getElementById(
        "whatsappButton"
    );


if (whatsappButton) {

    whatsappButton.href =
        whatsappURL;

}


/* =========================
   SCROLL REVEAL
========================= */

const sections =
    document.querySelectorAll(
        ".section"
    );


/*
    لو المتصفح لا يدعم
    IntersectionObserver
*/

if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    sections.forEach(
        function (section) {

            observer.observe(
                section
            );

        }
    );

} else {

    /*
        fallback للمتصفحات القديمة
    */

    sections.forEach(
        function (section) {

            section.classList.add(
                "visible"
            );

        }
    );

}
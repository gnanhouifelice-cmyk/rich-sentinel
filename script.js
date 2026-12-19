const introScreen = document.getElementById("intro-screen");
const introSkipButton = document.getElementById("intro-skip");
const heroHeading = document.querySelector("#accueil h1");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (introScreen && introSkipButton && heroHeading && !prefersReducedMotion.matches) {
    let introClosed = false;
    let closeFallback;

    const finishIntro = () => {
        if (introClosed) {
            return;
        }

        introClosed = true;
        window.clearTimeout(closeFallback);
        introScreen.hidden = true;
        document.body.classList.remove("intro-active");
        heroHeading.focus({ preventScroll: true });
    };

    const closeIntro = () => {
        if (introClosed || introScreen.classList.contains("is-closing")) {
            return;
        }

        introScreen.classList.add("is-closing");
        closeFallback = window.setTimeout(finishIntro, 1000);
    };

    introScreen.addEventListener("transitionend", (event) => {
        if (event.target === introScreen && event.propertyName === "clip-path") {
            finishIntro();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!introScreen.hidden && event.key === "Escape") {
            closeIntro();
        } else if (!introScreen.hidden && event.key === "Tab") {
            event.preventDefault();
            introSkipButton.focus();
        }
    });

    introSkipButton.addEventListener("click", closeIntro);
    introScreen.hidden = false;
    document.body.classList.add("intro-active");
    introSkipButton.focus({ preventScroll: true });
    window.setTimeout(closeIntro, 2400);
}

/* ============================================================================================
    04. INTERAKTIV DETALJEMENU
============================================================================================= */

// navngivning og referering af variabler
// billeder til detaljemenuen
const detailButtons = document.querySelectorAll(".detail-button[data-image]");
const detailsImage = document.querySelector(".details-image"); // startbilledet

// farvemenu
const detailColors = document.querySelector(".detail-colors");
const colorDetailButton = document.querySelector('.detail-button[data-image-class="color-image"]');

// jeg bruger .detail-color-options .bundle-color, så jeg udelukkende rammer farveknapperne i detaljemenuen og ikke dem i mersalgssektionen
const detailColorButtons = document.querySelectorAll(".detail-color-options .bundle-color");
const detailColorName = document.querySelector(".detail-color-name");

// lukke knap til detaljemenuen
const closeDetails = document.querySelector(".close-details");

// navigation knapper
const detailsNavigation = document.querySelector(".details-navigation");
const detailPrev = document.querySelector(".detail-prev");
const detailNext = document.querySelector(".detail-next");


// DETALJEMENU-FUNKTIONALITET
// genanvendelig funktion, der nulstiller detaljemenuen til starttilstanden
function resetDetails() {

    detailButtons.forEach(function (button) { // forEach = alle
        button.classList.remove("active");
        button.setAttribute("aria-expanded", "false");
    });

    detailsImage.className = "details-image"; // ændrer klassen og aktiverer de aktuelle CSS regler
    detailsImage.src = "Images/produktBilleder/sageGreenFlyvende.png"; // standardbilledet
    detailsImage.alt = "Svævende Lumina ONE i Sage Green";

    closeDetails.hidden = true;
    detailsNavigation.hidden = true;
    detailColors.hidden = true;
}

// funktion med formål at finde ud af hvorvidt en detaljeknap ligger først eller sidst i rækken
function updateNavigation(button) {

    // NodeList kan ikke indexOf(), derfor Array.from, da vi skal bestemme den aktuelle detaljeknaps index nummer
    const activeIndex = Array.from(detailButtons).indexOf(button); // .indexOf(button) kaldes senere

    detailPrev.disabled = activeIndex === 0;
    detailNext.disabled = activeIndex === detailButtons.length - 1;

    detailsNavigation.hidden = false;
}

// funktionen gælder alle detaljeknapperne
detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // undersøger, om den valgte knap har klassen active
        const isActive = button.classList.contains("active");

        resetDetails();

        if (!isActive) { // ! betyder "ikke", så hvis en knap ikke er aktiv

            // tilføjer klassen active og udvider tilgængeligheds info
            button.classList.add("active");
            button.setAttribute("aria-expanded", "true");

            // skifter billede, alt-tekst, billedets CSS-class og viser lukke knappen og navigations pilene
            detailsImage.src = button.dataset.image;
            detailsImage.alt = button.dataset.alt;
            detailsImage.classList.add(button.dataset.imageClass);
            closeDetails.hidden = false;
            updateNavigation(button);

            // viser farvepanelet, hvis farvedetalje knappen er den valgte
            if (button.dataset.imageClass === "color-image") {
                detailColors.hidden = false;
            }

        }
    });
});

// lukker detaljen ved klik på krydset
closeDetails.addEventListener("click", function () {

    // gemmer en reference til den knap der er aktiv
    const activeButton = document.querySelector(".detail-button.active");

    resetDetails();

    // tilgængelighed
    if (activeButton) {
        activeButton.focus();
    }
});

// navigerer til den førliggende detalje med pil
detailPrev.addEventListener("click", function () {

    const activeButton = document.querySelector(".detail-button.active");
    const activeIndex = Array.from(detailButtons).indexOf(activeButton);

    if (activeIndex > 0) {
        detailButtons[activeIndex - 1].click(); // aktiverer førliggende knap (-1) via tidligere funktion
    }
});

// navigerer til den næste detalje med pil
detailNext.addEventListener("click", function () {

    const activeButton = document.querySelector(".detail-button.active");
    const activeIndex = Array.from(detailButtons).indexOf(activeButton);

    if (activeIndex >= 0 && activeIndex < detailButtons.length - 1) {
        detailButtons[activeIndex + 1].click(); // aktiverer næste knap (+1) via tidligere funktion
    }
});


// FARVESKIFT I DETALJEMENUEN
detailColorButtons.forEach(function (button) { // forEach gennemgår de 4 knapper

    button.addEventListener("click", function () {

        // fjerner markeringen fra alle farveknapper
        detailColorButtons.forEach(function (colorButton) {
            colorButton.classList.remove("active");
            colorButton.setAttribute("aria-pressed", "false");
        });

        // markerer den valgte farveknap
        button.classList.add("active"); 
        button.setAttribute("aria-pressed", "true");

        // skifter produktbillede og farvens navn
        detailsImage.src = button.dataset.image;
        detailColorName.textContent = button.getAttribute("aria-label");
        detailsImage.alt = "Lumina ONE i " + detailColorName.textContent;

        // gemmer den valgte farve, så den læses i den oprindelige åbningsfunktion
        colorDetailButton.dataset.image = button.dataset.image;
        colorDetailButton.dataset.alt = detailsImage.alt;
    });
});

/* ============================================================================================
    05. AMBIENT LIGHTING
============================================================================================= */

const ambientModes = document.querySelectorAll(".ambient-mode");

// en observer, som registrerer, når et element kommer ind i brugerens viewport
const ambientObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible"); // tilføjer klassen visible og dens CSS

            ambientObserver.unobserve(entry.target);
        }
    });

}, {
    threshold: 0.3 // synlighedsprocent
});

// tilføjer klassen animate og dermed css til hver sektion
ambientModes.forEach(function (mode) {

    mode.classList.add("animate");

    ambientObserver.observe(mode); // fortæller observeren hvad den skal observere
});

/* ============================================================================================
    06. ANMELDELSESKARUSSEL
============================================================================================= */

const reviewsTrack = document.querySelector(".reviews-track");
const reviewSlides = document.querySelectorAll(".review-slide");
const reviewPrev = document.querySelector(".review-prev"); // knap til at navigere til forrige anmeldelse
const reviewNext = document.querySelector(".review-next"); // knap til at navigere til næste anmeldelse

// kopierer den første og sidste anmeldelse for en seamless looping karrusel uden synlige hop eller afbrydelser
// cloneNode(true) kloner et element og alle dens underliggende elementer
const firstClone = reviewSlides[0].cloneNode(true);
const lastClone = reviewSlides[reviewSlides.length - 1].cloneNode(true);

reviewsTrack.append(firstClone); // indsætter et element som det sidste barn af reviewsTrack
reviewsTrack.prepend(lastClone); // indsætter et element som det første barn af reviewsTrack

// karrusellens tilstand når siden indlæses
// fortæller js hvilken position karrusellen befinder sig på
let reviewIndex = 1; // 1, da 0 nu er den klonede kopi
let isSliding = false;

// rykker karrusellen
reviewsTrack.style.transition = "none";
reviewsTrack.style.transform = "translateX(-100%)";

// funktion der bevæger karrusellen i den valgte retning
function slideReview(direction) { // direction kommer nede fra reviewPrev- og Next

    if (isSliding) {
        return; // funktionen udføres ikke, hvis den allerede er igang
    }

    isSliding = true;

    reviewIndex = reviewIndex + direction;

    reviewsTrack.style.transition = ""; // tidligere js regel erstattes med oprindelig css

    reviewsTrack.style.transform =
        `translateX(-${reviewIndex * 100}%)`;
}

// nulstiller positionen usynligt, når vi når en kopi
function finishReviewSlide() {

    if (reviewIndex === 0) { // 0 = klon af sidste

        reviewsTrack.style.transition = "none";

        reviewIndex = reviewSlides.length; // reviewSlides er stadig de 3 originaler

    } else if (reviewIndex === reviewSlides.length + 1) {

        reviewsTrack.style.transition = "none";

        reviewIndex = 1;
    }

    reviewsTrack.style.transform =
        `translateX(-${reviewIndex * 100}%)`; // udfører positionsskiftet der lige er udregnet

    // sikrer, at browseren registrerer nulstillingen inden den næste animation starter
    // void betyder, at man ikke skal bruge den værdi, der returneres
    void reviewsTrack.offsetWidth;

    isSliding = false;
}

// lytter efter afslutningen på en CSS-transition
reviewsTrack.addEventListener("transitionend", function (event) {

    if (event.target === reviewsTrack &&
        event.propertyName === "transform") {

        finishReviewSlide();
    }
});

// navigerer til forrige anmeldelse
reviewPrev.addEventListener("click", function () {
    slideReview(-1);
});

// navigerer til næste anmeldelse
reviewNext.addEventListener("click", function () {
    slideReview(1);
});

/* ============================================================================================
    08. MERSALGSSEKTION
============================================================================================= */

// .bundle-colors .bundle-color, så jeg ikke påvirker farveknapperne i detaljemenuen
const bundleColorButtons = document.querySelectorAll(".bundle-colors .bundle-color");
const bundleImage = document.querySelector(".bundle-images img");
const bundleColorName = document.querySelector(".bundle-color-name");

// samme koncept som i tidligere farvemenu
bundleColorButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // fjerner markeringen fra alle farveknapper
        bundleColorButtons.forEach(function (colorButton) {
            colorButton.classList.remove("active");
            colorButton.setAttribute("aria-pressed", "false");
        });

        // markerer den valgte farveknap
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // skifter produktbillede og farvens navn
        bundleImage.src = button.dataset.image;
        bundleColorName.textContent = button.getAttribute("aria-label");
        bundleImage.alt = "To Lumina ONE i " + bundleColorName.textContent;
    });
});

/* ============================================================================================
    10. DET FÅR DU MED
============================================================================================= */

const unboxingImages = document.querySelector(".unboxing-images");

const unboxingObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.intersectionRatio >= 0.4) {
            entry.target.classList.add("visible"); // når mindst 40% (derfor 0.4) af containeren er synlig, tilføjes klassen .visible og dens CSS
        } else {
            entry.target.classList.remove("visible"); // når mindre end 40% synlig remover den
        }
    });
}, { threshold: 0.4 });

unboxingImages.classList.add("animate");
unboxingObserver.observe(unboxingImages);
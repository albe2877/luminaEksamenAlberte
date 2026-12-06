/* ============================================================================================
    04. INTERAKTIV DETALJEMENU
============================================================================================= */

// billeder til detaljemenuen
const detailButtons = document.querySelectorAll(".detail-button[data-image]");
const detailsImage = document.querySelector(".details-image");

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
// nulstiller detaljemenuen til starttilstanden
function resetDetails() {

    detailButtons.forEach(function (button) {
        button.classList.remove("active");
        button.setAttribute("aria-expanded", "false");
    });

    detailsImage.className = "details-image";
    detailsImage.src = "Images/produktBilleder/sageGreenFlyvende.png";
    detailsImage.alt = "Svævende Lumina ONE i Sage Green";

    // skjuler farvemenuen, lukke knappen og navigationen når details resettes
    closeDetails.hidden = true;
    detailsNavigation.hidden = true;
    detailColors.hidden = true;
}

// opdaterer navigationspilene
function updateNavigation(button) {

    const activeIndex = Array.from(detailButtons).indexOf(button);

    detailPrev.disabled = activeIndex === 0;
    detailNext.disabled = activeIndex === detailButtons.length - 1;

    detailsNavigation.hidden = false;
}

// gennemgår alle detaljeknapper med en data-image-attribut
detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // undersøger, om den valgte knap allerede er aktiv
        const isActive = button.classList.contains("active");

        resetDetails();

        if (!isActive) { // ! betyder "ikke", så hvis knappen ikke er aktiv, aktiveres den

            // aktiverer den valgte knap
            button.classList.add("active");
            button.setAttribute("aria-expanded", "true");

            // skifter billede, alt-tekst, billedets CSS-class og viser lukke knappen og navigations pilene
            detailsImage.src = button.dataset.image;
            detailsImage.alt = button.dataset.alt;
            detailsImage.classList.add(button.dataset.imageClass);
            closeDetails.hidden = false;
            updateNavigation(button);

            // viser farvepanelet, hvis farvedetaljen er valgt
            if (button.dataset.imageClass === "color-image") {
                detailColors.hidden = false;
            }

        }
    });
});

// lukker detaljen ved klik på krydset
closeDetails.addEventListener("click", function () {

    const activeButton = document.querySelector(".detail-button.active");

    resetDetails();

    if (activeButton) {
        activeButton.focus();
    }
});

// navigerer til den forrige detalje med pil
detailPrev.addEventListener("click", function () {

    const activeButton = document.querySelector(".detail-button.active");
    const activeIndex = Array.from(detailButtons).indexOf(activeButton);

    if (activeIndex > 0) {
        detailButtons[activeIndex - 1].click(); // aktiverer forrige knap (-1)
    }
});

// navigerer til den næste detalje med pil
detailNext.addEventListener("click", function () {

    const activeButton = document.querySelector(".detail-button.active");
    const activeIndex = Array.from(detailButtons).indexOf(activeButton);

    if (activeIndex >= 0 && activeIndex < detailButtons.length - 1) {
        detailButtons[activeIndex + 1].click(); // aktiverer næste knap (+1)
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

        // gemmer den valgte farve til næste åbning af farvepanelet
        colorDetailButton.dataset.image = button.dataset.image;
        colorDetailButton.dataset.alt = detailsImage.alt;
    });
});

/* ============================================================================================
    05. AMBIENT LIGHTING
============================================================================================= */

const ambientModes = document.querySelectorAll(".ambient-mode");

// registrerer, når et tekstafsnit kommer ind i brugerens synsfelt
const ambientObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            ambientObserver.unobserve(entry.target);
        }
    });

}, {
    threshold: 0.3
});

// tilføjer animationen til hver lysindstilling
ambientModes.forEach(function (mode) {

    mode.classList.add("animate");

    ambientObserver.observe(mode);
});

/* ============================================================================================
    06. ANMELDELSESKARUSSEL
============================================================================================= */

const reviewsTrack = document.querySelector(".reviews-track");
const reviewSlides = document.querySelectorAll(".review-slide");
const reviewPrev = document.querySelector(".review-prev"); // knap til at navigere til forrige anmeldelse
const reviewNext = document.querySelector(".review-next"); // knap til at navigere til næste anmeldelse

// kopierer den første og sidste anmeldelse for bedre flow i den uendelige karrusel effekt
const firstClone = reviewSlides[0].cloneNode(true);
const lastClone = reviewSlides[reviewSlides.length - 1].cloneNode(true);

reviewsTrack.append(firstClone); // indsætter et element som det sidste barn af reviewsTrack
reviewsTrack.prepend(lastClone); // indsætter et element som det første barn af reviewsTrack

let reviewIndex = 1; // 1, da 0 er den klonede kopi
let isSliding = false;

reviewsTrack.style.transition = "none";
reviewsTrack.style.transform = "translateX(-100%)";

// bevæger karrusellen i den valgte retning
function slideReview(direction) {

    if (isSliding) {
        return;
    }

    isSliding = true;

    reviewIndex = reviewIndex + direction;

    reviewsTrack.style.transition = "";

    reviewsTrack.style.transform =
        `translateX(-${reviewIndex * 100}%)`;
}

// nulstiller positionen usynligt, når vi når en kopi
function finishReviewSlide() {

    if (reviewIndex === 0) {

        reviewsTrack.style.transition = "none";

        reviewIndex = reviewSlides.length;

    } else if (reviewIndex === reviewSlides.length + 1) {

        reviewsTrack.style.transition = "none";

        reviewIndex = 1;
    }

    reviewsTrack.style.transform =
        `translateX(-${reviewIndex * 100}%)`;

    // sikrer, at browseren registrerer nulstillingen inden den næste animation starter
    void reviewsTrack.offsetWidth;

    isSliding = false;
}

// registrerer når sliding-animationen er færdig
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
            entry.target.classList.add("visible"); // når mindst 40% (derfor 0.4) af containeren er synlig, tilføjes visible, og billederne svæver op
        } else {
            entry.target.classList.remove("visible"); // når mindre end 40% synlig remover den
        }
    });
}, { threshold: 0.4 });

unboxingImages.classList.add("animate");
unboxingObserver.observe(unboxingImages);
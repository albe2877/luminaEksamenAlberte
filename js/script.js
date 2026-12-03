// billeder til detaljemenuen
const detailButtons = document.querySelectorAll(".detail-button[data-image]");
const detailsImage = document.querySelector(".details-image");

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

    // skjuler lukke knappen og navigationen når details resettes
    closeDetails.hidden = true;
    detailsNavigation.hidden = true;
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



// SCROLL-ANIMATION TIL AMBIENT LIGHTING SEKTION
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



// ANMELDELSESKARRUSEL SEKTION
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



// DET FÅR DU MED SEKTIONS SCROLL-ANIMATION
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
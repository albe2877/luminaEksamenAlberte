// billeder til detaljemenuen
const detailButtons = document.querySelectorAll(".detail-button[data-image]");
const detailsImage = document.querySelector(".details-image");

// lukke knap til detaljemenuen
const closeDetails = document.querySelector(".close-details");

// navigation knapper
const detailsNavigation = document.querySelector(".details-navigation");
const detailPrev = document.querySelector(".detail-prev");
const detailNext = document.querySelector(".detail-next");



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



// SCROLL-ANIMATION TIL AMBIENT LIGHTING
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
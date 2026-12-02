const batteryButton = document.querySelector("#battery-button");
const detailsImage = document.querySelector(".details-image");

batteryButton.addEventListener("click", function () {

    batteryButton.classList.toggle("active");

    if (batteryButton.classList.contains("active")) {

        detailsImage.classList.add("battery-image");

        detailsImage.src = "Images/produktBilleder/sageGreenOpladning.png";
        detailsImage.alt = "Detaljebillede af Lumina ONEs USB-C opladerport";
        batteryButton.setAttribute("aria-expanded", "true");

    } else {

        detailsImage.classList.remove("battery-image");

        detailsImage.src = "Images/produktBilleder/sageGreenFlyvende.png";
        detailsImage.alt = "Svævende Lumina ONE i Sage Green";
        batteryButton.setAttribute("aria-expanded", "false");

    }
});
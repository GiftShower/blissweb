let slideIndex = 0;
showSlides(slideIndex);

// Next/previous controls
document.getElementById("prev").addEventListener("click", function () {
    showSlides(slideIndex -= 1)
    console.log("heasdf")
})
document.getElementById("next").addEventListener("click", function () {
    showSlides(slideIndex += 1)
})

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("bms");
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides.item(slideIndex - 1).style.display = "block";
}


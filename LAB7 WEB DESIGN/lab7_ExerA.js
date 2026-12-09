// Part 1 & Part 2: Automatic Slideshow
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return;

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide and wrap around at the end
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide (0-based index)
    slides[slideIndex - 1].style.display = "block";

    // Pass function reference (without parentheses) to repeat every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start the slideshow
showSlides();

// Part 1 & Part 2: Volunteer Progress Bar with Percentage, Reset & Full State
let progress = 0;
const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMessage = document.getElementById("status-message");

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%";
        bar.textContent = progress + "%";

        if (progress === 100) {
            statusMessage.textContent = "Registration full!";
            joinBtn.disabled = true;
        }
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.textContent = "0%";
    statusMessage.textContent = "";
    joinBtn.disabled = false;
});

// Part 1 & Part 2: Independent Collapsible FAQ Items
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});
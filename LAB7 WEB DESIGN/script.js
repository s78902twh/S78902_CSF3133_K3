document.addEventListener("DOMContentLoaded", function () {
  // 4. Automatic Slideshow
  let slideIndex = 0;

  function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
      slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
  }

  showSlides();

  // 6. Progress Bar
  const progressBar = document.getElementById("progress-bar");
  const increaseButton = document.getElementById("increase-progress");
  const resetButton = document.getElementById("reset-progress");
  let progress = 0;

  increaseButton.addEventListener("click", function () {
    if (progress < 100) {
      progress += 20;
      progressBar.style.width = progress + "%";
      progressBar.textContent = progress + "%";
    } else {
      alert("Coastal cleanup milestone reached (100%)!");
    }
  });

  resetButton.addEventListener("click", function () {
    progress = 0;
    progressBar.style.width = "0%";
    progressBar.textContent = "0%";
  });

  // 7. Collapsible Sections
  const collapsibles = document.querySelectorAll(".collapsible");

  collapsibles.forEach(function (button) {
    button.addEventListener("click", function () {
      const content = this.nextElementSibling;
      if (content.style.display === "block") {
        content.style.display = "none";
      } else {
        content.style.display = "block";
      }
    });
  });
});
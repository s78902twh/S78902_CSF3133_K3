// 5. Dynamic Progress Bar Tracking the 4 Required Form Fields
document.addEventListener("DOMContentLoaded", function () {
    const trackedFields = document.querySelectorAll(".track-field");
    const progressBar = document.getElementById("form-progress");
    const progressMessage = document.getElementById("progress-message");
    const form = document.getElementById("membership-form");

    // Calculate and update progress bar (+25% per filled field, -25% when cleared)
    function updateFormProgress() {
        let filledCount = 0;

        trackedFields.forEach(function (field) {
            if (field.value.trim() !== "") {
                filledCount++;
            }
        });

        const percentage = filledCount * 25;
        progressBar.style.width = percentage + "%";
        progressBar.textContent = percentage + "%";

        if (percentage === 100) {
            progressMessage.textContent = "Ready to submit!";
        } else {
            progressMessage.textContent = "";
        }
    }

    // Listen for text input and select dropdown changes
    trackedFields.forEach(function (field) {
        field.addEventListener("input", updateFormProgress);
        field.addEventListener("change", updateFormProgress);
    });

    // Handle form submission
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Welcome to SmashUMT Badminton Club! Your registration has been received.");
        form.reset();
        updateFormProgress();
    });
});
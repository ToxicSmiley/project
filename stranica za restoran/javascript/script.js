document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("reservationForm");
    const confirmation = document.getElementById("confirmation");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        form.style.display = "none";
        confirmation.style.display = "block";
    });
});

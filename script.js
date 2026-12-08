
document.addEventListener("DOMContentLoaded", function () {

    // Accept Invitation Button
    const acceptBtn = document.getElementById("acceptBtn");
    const message = document.getElementById("message");

    if (acceptBtn && message) {
        acceptBtn.addEventListener("click", function () {
            message.textContent =
                "Thank you for accepting our invitation! ❤️";

            acceptBtn.textContent = "Invitation Accepted ✓";
            acceptBtn.style.background = "#76572e";
        });
    }


    // Invitation Details
    const invitationText = `
بسم الله الرحمن الرحيم

Wedding Invitation

You are cordially invited to the Nikah ceremony of:

Groom: Furqan Bin Imran
Bride: Sana Bin Imran

Date: Sunday, 31 January 2027
Time: 7:00 PM

Venue: Jamia Masjid Faizan-e-Ameer Muawiya
Sector 11-F, North Karachi

Google Maps Location:
https://www.google.com/maps/search/?api=1&query=Jamia+Masjid+Faizan+e+Ameer+Muawiya+Sector+11-F+North+Karachi

Your presence and prayers will make our day special.
    `;


    // WhatsApp Share Button
    const shareBtn = document.getElementById("shareBtn");

    if (shareBtn) {
        shareBtn.addEventListener("click", async function () {

            const whatsappUrl =
                "https://wa.me/?text=" +
                encodeURIComponent(invitationText);

            window.open(whatsappUrl, "_blank");

        });
    }


    // Nikah Date and Time
    // Pakistan Time: UTC +05:00
    const nikahDate = new Date(
        "2027-01-31T19:00:00+05:00"
    ).getTime();


    // Countdown Elements
    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");
    const countdownElement = document.getElementById("countdown");


    // Update Countdown
    function updateCountdown() {

        const now = Date.now();
        const difference = nikahDate - now;

        if (difference <= 0) {

            if (countdownElement) {
                countdownElement.innerHTML =
                    "<h3>Today is the Special Day! ❤️</h3>";
            }

            clearInterval(countdownTimer);
            return;
        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );


        if (daysElement) {
            daysElement.textContent = String(days).padStart(2, "0");
        }

        if (hoursElement) {
            hoursElement.textContent = String(hours).padStart(2, "0");
        }

        if (minutesElement) {
            minutesElement.textContent = String(minutes).padStart(2, "0");
        }

        if (secondsElement) {
            secondsElement.textContent = String(seconds).padStart(2, "0");
        }

    }


    // Start Countdown
    updateCountdown();

    const countdownTimer = setInterval(updateCountdown, 1000);


    console.log("Nikah Invitation Website Loaded Successfully!");

});


function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    
    // Target: January 1st of next year at 00:00:00 in EST
    // We create a string for the target time in EST
    const targetDate = new Date(`January 1, ${currentYear + 1} 00:00:00 EST`);

    const diff = targetDate - now;

    if (diff <= 0) {
        document.querySelector(".container").innerHTML = "<h1>Happy New Year!</h1>";
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = d;
    document.getElementById("hours").innerText = h < 10 ? '0' + h : h;
    document.getElementById("minutes").innerText = m < 10 ? '0' + m : m;
    document.getElementById("seconds").innerText = s < 10 ? '0' + s : s;
}

// Update every second
setInterval(updateCountdown, 1000);
updateCountdown(); // Run immediately
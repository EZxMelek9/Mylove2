document.getElementById("heart").addEventListener("click", function() {
    document.getElementById("envelope").classList.add("open");
    this.style.opacity = "0"; // Hide the heart when clicked
});

document.getElementById("openBtn").addEventListener("click", function() {
    document.getElementById("envelope").classList.add("open");
    document.getElementById("heart").style.opacity = "0";
});

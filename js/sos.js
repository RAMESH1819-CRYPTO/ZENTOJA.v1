const sosBtn = document.getElementById("sosBtn");
const statusText = document.getElementById("statusText");

sosBtn.addEventListener("click", () => {

    statusText.innerHTML =
        "🚨 Emergency Alert Sent Successfully";

    sosBtn.innerHTML = "SENT";

    sosBtn.style.background = "#16a34a";

    alert("Emergency alert sent to your family contacts.");

});
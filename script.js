// GET DATA FROM URL
const params = new URLSearchParams(window.location.search);

document.getElementById("serviceName").innerText = params.get("name");
document.getElementById("servicePrice").innerText = "Price: " + params.get("price");
document.getElementById("serviceImg").src = params.get("img");
// Booking Logic
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        // Step 1: Page refresh aagaama thadukka
        event.preventDefault();

        // Step 2: Confirm message-ai show panna
        document.getElementById("confirmBox").style.display = "block";

        // Optional: Form fields-ai clear panna
        bookingForm.reset();
    });
}
function loadMoreReviews() {
    let moreReviews = `
    <div class="review">Karthik ⭐⭐⭐⭐⭐<p>Excellent work!</p></div>
    <div class="review">Deepa ⭐⭐⭐⭐<p>Nice experience.</p></div>
    <div class="review">Surya ⭐⭐⭐⭐⭐<p>Best studio!</p></div>
    <div class="review">Lakshmi ⭐⭐⭐⭐<p>Very creative shots.</p></div>
    <div class="review">Ravi ⭐⭐⭐⭐⭐<p>Super satisfied!</p></div>
    `;

    document.getElementById("reviewBox").innerHTML += moreReviews;
}
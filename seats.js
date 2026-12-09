
const seatContainer = document.getElementById("seats");

let selectedSeats = [];

const params = new URLSearchParams(window.location.search);
const price = Number(params.get("price")) || 150;
const movie = params.get("movie") || "Unknown";

// Display selected movie name
document.getElementById("movieName").innerText =
    "Selected Movie: " + movie;

// Create seats
for (let row = 0; row < 5; row++) {
    for (let col = 1; col <= 6; col++) {

        let seat = document.createElement("button");

        seat.innerText = String.fromCharCode(65 + row) + col;
        seat.className = "seat";

        seat.onclick = function () {
            if (selectedSeats.includes(seat.innerText)) {
                selectedSeats = selectedSeats.filter(
                    s => s !== seat.innerText
                );
                seat.classList.remove("selected");
            } else {
                selectedSeats.push(seat.innerText);
                seat.classList.add("selected");
            }

            updateBooking();
        };

        seatContainer.appendChild(seat);
    }
}

// Update booking details
function updateBooking() {
    document.getElementById("selected").innerText =
        "Selected Seats: " + (selectedSeats.join(", ") || "None");

    document.getElementById("total").innerText =
        "Total Price: ₹" + (selectedSeats.length * price);
}

// Confirm booking using Java Servlet
function confirmBooking() {

    if (selectedSeats.length === 0) {
        alert("Please select at least one seat!");
        return;
    }

    const seats = selectedSeats.join(",");
    const count = selectedSeats.length;
    const amount = count * price;

    // Create form to send booking details to Java
    const form = document.createElement("form");

    form.method = "POST";
    form.action = "BookingServlet";

    const details = {
        movie: movie,
        seats: seats,
        count: count,
        amount: amount
    };

    // Add booking details to form
    for (const key in details) {

        const input = document.createElement("input");

        input.type = "hidden";
        input.name = key;
        input.value = details[key];

        form.appendChild(input);
    }

    // Submit booking to Java Servlet
    document.body.appendChild(form);
    form.submit();
}

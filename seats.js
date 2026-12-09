
const seatContainer = document.getElementById("seats");

let selectedSeats = [];

const params = new URLSearchParams(window.location.search);

const price = Number(params.get("price")) || 150;
const movie = params.get("movie") || "Unknown";

document.getElementById("movieName").innerText =
    "Selected Movie: " + movie;

// Create seats
for (let row = 0; row < 5; row++) {
    for (let col = 1; col <= 6; col++) {

        let seat = document.createElement("button");

        seat.innerText =
            String.fromCharCode(65 + row) + col;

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
        "Selected Seats: " +
        (selectedSeats.join(", ") || "None");

    document.getElementById("total").innerText =
        "Total Price: ₹" +
        (selectedSeats.length * price);
}

// Confirm booking and save details
function confirmBooking() {

    if (selectedSeats.length === 0) {
        alert("Please select at least one seat!");
        return;
    }

    const bookingId =
        "LM" + Math.floor(100000 + Math.random() * 900000);

    const booking = {
        bookingId: bookingId,
        movie: movie,
        seats: selectedSeats.join(", "),
        count: selectedSeats.length,
        amount: selectedSeats.length * price
    };

    // Save booking in browser
    let bookings = JSON.parse(
        localStorage.getItem("myBookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem(
        "myBookings",
        JSON.stringify(bookings)
    );

    // Open confirmation page
    const bookingDetails = new URLSearchParams(booking);

    window.location.href =
        "booking-success.html?" + bookingDetails.toString();
}

updateBooking();

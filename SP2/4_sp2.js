
// Accessing HTML elements

let seats = document.querySelectorAll(".seat");

let movie = document.getElementById("movie");

let selectedSeats = [];

let price = Number(movie.value);


// 1. Seat selection using click event

seats.forEach(function(seat) {

    seat.addEventListener("click", function() {

        // Check if seat is already booked

        if (seat.classList.contains("booked")) {

            return;

        }

        // Select or deselect seat

        if (seat.classList.contains("selected")) {

            seat.classList.remove("selected");

            selectedSeats = selectedSeats.filter(
                function(number) {
                    return number !== seat.innerHTML;
                }
            );

        } else {

            seat.classList.add("selected");

            selectedSeats.push(seat.innerHTML);

        }

        // Update booking summary

        updateSummary();

    });

});


// 2. Function to update booking summary

function updateSummary() {

    let total = selectedSeats.length * price;

    document.getElementById("selectedSeats").innerHTML =
    selectedSeats.length > 0 ? selectedSeats.join(", ") : "None";

    document.getElementById("totalSeats").innerHTML =
    selectedSeats.length;

    document.getElementById("totalAmount").innerHTML =
    total;

}


// 3. Change movie and ticket price

movie.addEventListener("change", function() {

    price = Number(movie.value);

    let movieName = movie.options[movie.selectedIndex].text;

    movieName = movieName.split(" - ")[0];

    document.getElementById("movieName").innerHTML =
    movieName;

    updateSummary();

});


// 4. Confirm booking

document.getElementById("bookBtn").addEventListener("click", function() {

    if (selectedSeats.length === 0) {

        document.getElementById("message").innerHTML =
        "Please select at least one seat!";

    } else {

        // Mark selected seats as booked

        seats.forEach(function(seat) {

            if (selectedSeats.includes(seat.innerHTML)) {

                seat.classList.remove("selected");

                seat.classList.add("booked");

            }

        });

        document.getElementById("message").innerHTML =
        "Booking Successful! Enjoy Your Movie.";

        // Clear selected seats

        selectedSeats = [];

        updateSummary();

    }

});

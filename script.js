
function bookMovie(movieName) {

    const movies = JSON.parse(localStorage.getItem("movies")) || [];

    const selectedMovie = movies.find(movie =>
        movie.title === movieName
    );

    const price = selectedMovie ? selectedMovie.price : 150;

    window.location.href =
        "seats.html?movie=" + encodeURIComponent(movieName) +
        "&price=" + price;
}
function searchMovies() {
    let input = document.getElementById("movieSearch").value.toLowerCase();

    let movies = document.querySelectorAll(".movie-card");

    movies.forEach(function(movie) {
        let movieName = movie.querySelector("h3").textContent.toLowerCase();

        if (movieName.includes(input)) {
            movie.style.display = "block";
        } else {
            movie.style.display = "none";
        }
    });
}

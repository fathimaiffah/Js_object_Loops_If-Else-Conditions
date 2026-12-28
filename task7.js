let prompt = require("prompt-sync")();

let movies = {

    movie1: {
        id: 1,
        name: "Leo",
        seats: 25,
        price: 1200,
        time: 10
    },

    movie2: {
        id: 2,
        name: "Jailer",
        seats: 15,
        price: 1500,
        time: 14
    },

    movie3: {
        id: 3,
        name: "Amaran",
        seats: 0,
        price: 1000,
        time: 17
    },

    movie4: {
        id: 4,
        name: "Vikram",
        seats: 30,
        price: 1800,
        time: 18
    },

    movie5: {
        id: 5,
        name: "Master",
        seats: 20,
        price: 1600,
        time: 21
    }
};

console.log("Movie Show Details");

for (let key in movies) {

    let movie = movies[key];

    console.log("Movie ID : " + movie.id);
    console.log("Movie Name : " + movie.name);
    console.log("Ticket Price : Rs. " + movie.price);
    console.log("Show Time : " + movie.time + ":00");

    if (movie.seats == 0) {

        console.log("House Full");

    } else {

        console.log("Available Seats : " + movie.seats);
    }

    console.log("----------------------------");
}

let customer = prompt("Enter Customer Name : ");

let movieId = Number(prompt("Enter Movie ID : "));

let tickets = Number(prompt("Enter Number of Tickets : "));

let found = false;

for (let key in movies) {

    let movie = movies[key];

    if (movie.id == movieId) {

        found = true;

        if (movie.seats == 0) {

            console.log("House Full");

        } else if (tickets > 0 && tickets % 1 == 0 &&
                   tickets <= movie.seats) {

            let totalCost = movie.price * tickets;
            let discount = 0;

            if (movie.time < 18) {

                discount = totalCost * 10 / 100;
            }

            let finalCost = totalCost - discount;

            movie.seats -= tickets;

            console.log("Booking Successful");
            console.log("Customer : " + customer);
            console.log("Movie : " + movie.name);
            console.log("Show Time : " + movie.time + ":00");
            console.log("Tickets : " + tickets);
            console.log("Total Cost : Rs. " + totalCost);
            console.log("Discount : Rs. " + discount);
            console.log("Final Cost : Rs. " + finalCost);
            console.log("Remaining Seats : " + movie.seats);

        } else {

            console.log("Invalid Quantity or Insufficient Seats");
        }
    }
}

if (found == false) {

    console.log("Invalid Movie ID");
}
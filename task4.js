let prompt = require("prompt-sync")();

let flights = {

    flight1: {
        number: "UL201",
        destination: "Dubai",
        price: 95000,
        seats: 12
    },

    flight2: {
        number: "UL202",
        destination: "Singapore",
        price: 75000,
        seats: 8
    },

    flight3: {
        number: "UL203",
        destination: "Malaysia",
        price: 65000,
        seats: 0
    },

    flight4: {
        number: "UL204",
        destination: "India",
        price: 35000,
        seats: 15
    },

    flight5: {
        number: "UL205",
        destination: "Thailand",
        price: 85000,
        seats: 6
    }
};

console.log("Flight Details");

for (let key in flights) {

    let flight = flights[key];

    console.log("Flight Number : " + flight.number);
    console.log("Destination : " + flight.destination);
    console.log("Ticket Price : Rs. " + flight.price);

    if (flight.seats > 0) {

        console.log("Available Seats : " + flight.seats);

    } else {

        console.log("Flight Fully Booked");
    }

    console.log("----------------------------");
}

let passenger = prompt("Enter Passenger Name : ");

let flightNumber = prompt("Enter Flight Number : ");

let budget = Number(prompt("Enter Your Budget : "));

let found = false;

for (let key in flights) {

    let flight = flights[key];

    if (flight.number == flightNumber) {

        found = true;

        console.log("Passenger : " + passenger);
        console.log("Destination : " + flight.destination);

        if (flight.seats == 0) {

            console.log("Flight Fully Booked");

        } else if (budget >= flight.price) {

            console.log("Ticket Booking Successful");

            flight.seats--;

            let balance = budget - flight.price;

            console.log("Ticket Price : Rs. " + flight.price);
            console.log("Balance : Rs. " + balance);
            console.log("Remaining Seats : " + flight.seats);

        } else {

            console.log("Insufficient Budget");
        }
    }
}

if (found == false) {

    console.log("Invalid Flight Number");
}

console.log("Available Flights");

for (let key in flights) {

    let flight = flights[key];

    if (flight.seats > 0) {

        console.log(flight.number + " - " + flight.destination + " - " + flight.seats + " Seats");
    }
}
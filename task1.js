let vehicles = {

    vehicle1: {
        name: "Toyota Aqua",
        price: 6500,
        available: true,
        days: 5
    },

    vehicle2: {
        name: "Honda Fit",
        price: 7500,
        available: true,
        days: 10
    },

    vehicle3: {
        name: "Suzuki Alto",
        price: 4500,
        available: false,
        days: 4
    },

    vehicle4: {
        name: "Toyota Prius",
        price: 8500,
        available: true,
        days: 12
    },

    vehicle5: {
        name: "Nissan March",
        price: 5500,
        available: true,
        days: 7
    }
};

for (let key in vehicles) {

    let vehicle = vehicles[key];

    console.log("Vehicle Name : " + vehicle.name);
    console.log("Price Per Day : Rs. " + vehicle.price);
    console.log("Rental Days : " + vehicle.days);

    if (vehicle.available == true) {

        console.log("Vehicle Available");

        let totalCost = vehicle.price * vehicle.days;
        let discount = 0;

        if (vehicle.days > 7) {

            discount = totalCost * 15 / 100;
        }

        let finalCost = totalCost - discount;

        console.log("Total Cost : Rs. " + totalCost);
        console.log("Discount : Rs. " + discount);
        console.log("Final Rental Cost : Rs. " + finalCost);

    } else {

        console.log("Vehicle Not Available");
    }

    console.log("----------------------------");
}
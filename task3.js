let customers = {

    customer1: {
        name: "Kavin",
        units: 25
    },

    customer2: {
        name: "Naveen",
        units: 65
    },

    customer3: {
        name: "Roshini",
        units: 100
    },

    customer4: {
        name: "Nimal",
        units: 150
    },

    customer5: {
        name: "Kavitha",
        units: 220
    }
};

let totalCollection = 0;

for (let key in customers) {

    let customer = customers[key];

    let units = customer.units;
    let bill = 0;
    let surcharge = 0;

    if (units <= 30) {

        bill = units * 10;

    } else if (units <= 100) {

        bill = (30 * 10) + (units - 30) * 15;

    } else {

        bill = (30 * 10) + (70 * 15) + (units - 100) * 20;
    }

    if (bill > 2000) {

        surcharge = bill * 5 / 100;
    }

    let finalBill = bill + surcharge;

    totalCollection += finalBill;

    console.log("Customer Name : " + customer.name);
    console.log("Units Consumed : " + units);
    console.log("Electricity Bill : Rs. " + bill);
    console.log("Surcharge : Rs. " + surcharge);
    console.log("Final Bill : Rs. " + finalBill);

    console.log("----------------------------");
}

console.log("Total Collection : Rs. " + totalCollection);
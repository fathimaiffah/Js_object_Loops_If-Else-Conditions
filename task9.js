let prompt = require("prompt-sync")();

let tables = {

    table1: {
        number: 101,
        capacity: 2,
        available: true
    },

    table2: {
        number: 102,
        capacity: 4,
        available: false
    },

    table3: {
        number: 103,
        capacity: 6,
        available: true
    },

    table4: {
        number: 104,
        capacity: 8,
        available: true
    },

    table5: {
        number: 105,
        capacity: 10,
        available: false
    },

    table6: {
        number: 106,
        capacity: 12,
        available: true
    }
};

console.log("Restaurant Table Details");

for (let key in tables) {

    let table = tables[key];

    console.log("Table Number : " + table.number);
    console.log("Seating Capacity : " + table.capacity);

    if (table.available == true) {

        console.log("Available");

    } else {

        console.log("Already Reserved");
    }

    console.log("----------------------------");
}

let customer = prompt("Enter Customer Name : ");

let people = Number(prompt("Enter Number of People : "));

let suitableCount = 0;

console.log("Customer Name : " + customer);
console.log("Number of People : " + people);

if (people > 0 && people % 1 == 0) {

    console.log("Suitable Tables");

    for (let key in tables) {

        let table = tables[key];

        if (table.available == true && table.capacity >= people) {

            console.log("Table Number : " + table.number);
            console.log("Capacity : " + table.capacity);

            suitableCount++;

            console.log("----------------------------");
        }
    }

    if (suitableCount == 0) {

        console.log("No Table Available");

    } else {

        console.log("Total Suitable Tables : " + suitableCount);
    }

} else {

    console.log("Invalid Number of People");
}
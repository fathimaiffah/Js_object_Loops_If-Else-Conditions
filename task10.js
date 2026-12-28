let customers = {

    customer1: {
        name: "Azeem",
        dataLimit: 100,
        usedData: 65,
        monthlyFee: 2500
    },

    customer2: {
        name: "Hiruni",
        dataLimit: 50,
        usedData: 48,
        monthlyFee: 1500
    },

    customer3: {
        name: "Aravind",
        dataLimit: 80,
        usedData: 80,
        monthlyFee: 2000
    },

    customer4: {
        name: "Sajith",
        dataLimit: 120,
        usedData: 135,
        monthlyFee: 3500
    },

    customer5: {
        name: "Nafla",
        dataLimit: 60,
        usedData: 68,
        monthlyFee: 1800
    }
};

let totalIncome = 0;
let limitCount = 0;

for (let key in customers) {

    let customer = customers[key];

    let remainingData = customer.dataLimit - customer.usedData;

    let usagePercentage = customer.usedData / customer.dataLimit * 100;

    let extraData = 0;
    let extraCharge = 0;

    console.log("Customer Name : " + customer.name);
    console.log("Data Limit : " + customer.dataLimit + " GB");
    console.log("Used Data : " + customer.usedData + " GB");

    if (customer.usedData >= customer.dataLimit) {

        console.log("Data Limit Reached");

        limitCount++;

    } else if (usagePercentage > 90) {

        console.log("Data Limit Almost Reached");

    } else {

        console.log("Normal Usage");
    }

    if (customer.usedData > customer.dataLimit) {

        extraData = customer.usedData - customer.dataLimit;

        extraCharge = extraData * 100;

        remainingData = 0;
    }

    let finalBill = customer.monthlyFee + extraCharge;

    totalIncome += finalBill;

    console.log("Remaining Data : " + remainingData + " GB");
    console.log("Extra Data : " + extraData + " GB");
    console.log("Monthly Fee : Rs. " + customer.monthlyFee);
    console.log("Extra Charges : Rs. " + extraCharge);
    console.log("Final Monthly Bill : Rs. " + finalBill);

    console.log("----------------------------");
}

console.log("Limit Reached Customers : " + limitCount);
console.log("Total Monthly Income : Rs. " + totalIncome);
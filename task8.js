let customers = {

    customer1: {
        name: "Farhan",
        policyType: "Vehicle Insurance",
        premium: 25000,
        duration: 0.5
    },

    customer2: {
        name: "Nisha",
        policyType: "Health Insurance",
        premium: 35000,
        duration: 3
    },

    customer3: {
        name: "Roshan",
        policyType: "Life Insurance",
        premium: 60000,
        duration: 10
    },

    customer4: {
        name: "Thilini",
        policyType: "Travel Insurance",
        premium: 15000,
        duration: 0.75
    },

    customer5: {
        name: "Kishan",
        policyType: "Home Insurance",
        premium: 45000,
        duration: 5
    }
};

let shortTerm = 0;
let standard = 0;
let longTerm = 0;
let totalPremium = 0;

for (let key in customers) {

    let customer = customers[key];

    console.log("Customer Name : " + customer.name);
    console.log("Policy Type : " + customer.policyType);
    console.log("Premium : Rs. " + customer.premium);
    console.log("Duration : " + customer.duration + " Years");

    if (customer.duration < 1) {

        console.log("Short-Term Policy");

        shortTerm++;

    } else if (customer.duration <= 5) {

        console.log("Standard Policy");

        standard++;

    } else {

        console.log("Long-Term Policy");

        longTerm++;
    }

    totalPremium += customer.premium;

    console.log("----------------------------");
}

console.log("Short-Term Policies : " + shortTerm);
console.log("Standard Policies : " + standard);
console.log("Long-Term Policies : " + longTerm);
console.log("Total Premium Collected : Rs. " + totalPremium);
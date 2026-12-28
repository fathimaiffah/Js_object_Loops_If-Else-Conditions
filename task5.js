let members = {

    member1: {
        name: "Akash",
        type: "Gold",
        fee: 5000,
        expiryDays: 25
    },

    member2: {
        name: "Shalini",
        type: "Silver",
        fee: 3500,
        expiryDays: 4
    },

    member3: {
        name: "Dilan",
        type: "Premium",
        fee: 7500,
        expiryDays: 0
    },

    member4: {
        name: "Rizwan",
        type: "Basic",
        fee: 2500,
        expiryDays: -3
    },

    member5: {
        name: "Anjali",
        type: "Gold",
        fee: 5000,
        expiryDays: 18
    }
};

let activeCount = 0;
let expiredCount = 0;
let expiringCount = 0;
let totalIncome = 0;

for (let key in members) {

    let member = members[key];

    console.log("Member Name : " + member.name);
    console.log("Membership Type : " + member.type);
    console.log("Monthly Fee : Rs. " + member.fee);
    console.log("Expiry Days : " + member.expiryDays);

    if (member.expiryDays <= 0) {

        console.log("Membership Expired");

        expiredCount++;

    } else if (member.expiryDays < 7) {

        console.log("Membership Expiring Soon");

        expiringCount++;

    } else {

        console.log("Membership Active");

        activeCount++;
    }

    if (member.expiryDays > 0) {

        totalIncome += member.fee;
    }

    console.log("----------------------------");
}

console.log("Active Members : " + activeCount);
console.log("Expired Members : " + expiredCount);
console.log("Expiring Soon : " + expiringCount);
console.log("Total Monthly Income : Rs. " + totalIncome);
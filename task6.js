let parcels = {

    parcel1: {
        trackingNo: "PK101",
        destination: "Colombo",
        weight: 0.8,
        status: "Delivered"
    },

    parcel2: {
        trackingNo: "PK102",
        destination: "Kandy",
        weight: 3,
        status: "Pending"
    },

    parcel3: {
        trackingNo: "PK103",
        destination: "Jaffna",
        weight: 7,
        status: "In Transit"
    },

    parcel4: {
        trackingNo: "PK104",
        destination: "Galle",
        weight: 1,
        status: "Pending"
    },

    parcel5: {
        trackingNo: "PK105",
        destination: "Batticaloa",
        weight: 5,
        status: "Delivered"
    }
};

let pendingCount = 0;
let deliveredCount = 0;
let totalCharges = 0;

for (let key in parcels) {

    let parcel = parcels[key];

    let deliveryCharge = 0;

    if (parcel.weight <= 1) {

        deliveryCharge = 250;

    } else if (parcel.weight <= 5) {

        deliveryCharge = 500;

    } else {

        deliveryCharge = 1000;
    }

    console.log("Tracking Number : " + parcel.trackingNo);
    console.log("Destination : " + parcel.destination);
    console.log("Weight : " + parcel.weight + " KG");
    console.log("Status : " + parcel.status);
    console.log("Delivery Charge : Rs. " + deliveryCharge);

    if (parcel.status == "Pending") {

        console.log("Delivery Still Pending");

        pendingCount++;

    } else if (parcel.status == "Delivered") {

        deliveredCount++;
    }

    totalCharges += deliveryCharge;

    console.log("----------------------------");
}

console.log("Pending Parcel Details");

for (let key in parcels) {

    let parcel = parcels[key];

    if (parcel.status == "Pending") {

        console.log(parcel.trackingNo + " - " +
                    parcel.destination);
    }
}

console.log("Pending Parcels : " + pendingCount);
console.log("Delivered Parcels : " + deliveredCount);
console.log("Total Delivery Charges : Rs. " + totalCharges);
let products = {

    product1: {
        name: "Water Bottle",
        stock: 15,
        minStock: 10,
        price: 1200
    },

    product2: {
        name: "School Bag",
        stock: 3,
        minStock: 8,
        price: 3500
    },

    product3: {
        name: "Calculator",
        stock: 0,
        minStock: 5,
        price: 2500
    },

    product4: {
        name: "Lunch Box",
        stock: 12,
        minStock: 6,
        price: 1800
    },

    product5: {
        name: "Notebook",
        stock: 7,
        minStock: 15,
        price: 450
    },

    product6: {
        name: "Pencil Case",
        stock: 4,
        minStock: 10,
        price: 850
    }
};

let restockCount = 0;

for (let key in products) {

    let product = products[key];

    console.log("Product Name : " + product.name);
    console.log("Price : Rs. " + product.price);
    console.log("Available Stock : " + product.stock);
    console.log("Minimum Stock : " + product.minStock);

    if (product.stock == 0) {

        console.log("Out of Stock");

    } else if (product.stock < 5) {

        console.log("Critical Stock");

    } else {

        console.log("Stock Available");
    }

    if (product.stock < product.minStock) {

        let requiredStock = product.minStock - product.stock;

        console.log("Restocking Required");
        console.log("Required Quantity : " + requiredStock);

        restockCount++;

    } else {

        console.log("No Restocking Required");
    }

    console.log("----------------------------");
}

console.log("Products Need Restocking : " + restockCount);
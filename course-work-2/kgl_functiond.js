function calculateProcumentCosts (){

}function calculateProcurementCost(tonnageInKg, pricePerKg) {

    let totalCost = tonnageInKg * pricePerKg

    if (typeof (tonnageInKg) !== "number" || tonnageInKg < 0 || typeof (pricePerKg) !== "number" || pricePerKg < 0) {
        console.log('Invalid input')
    } else {
        return totalCost;
    }
}

console.log(calculateProcurementCost(9, 10000));

//2
const validateBuyerName = (buyerName) => {
    if (buyerName.length >= 2 && buyerName.length !== 0) {
        return true
    } else {
        return false;
    }
}

console.log(validateBuyerName('hanin'));

//3
function checkUserAuthorization(role) {
    switch (role) {
        case 'Manager':
            return 'procurement_and_sales';
        case 'Sales Agent':
            return 'sales_only';
        case 'Director':
            return 'view_aggregations';
        default:
            return 'unauthorized';
    }
}


// Part B: Object Creation and Manipulation
//4

function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
    return {
        id: Math.floor((Math.random())*9999)+1000,// Generate a random number between 1000-9999
        produceName,
        tonnageInKgs: tonnage,// parameter value
        buyerName:buyerName,// parameter value
        amountPaid: amountPaid,// parameter value
        saleDate: new Date(),// current date using new Date()
        isCreditSale: false
    }

}

console.log(createSalesRecord('rice', 34, 'hanin', 60000 ));

//5
let salesRecord = createSalesRecord('rice', 34, 'hanin', 60000);

//adding a new property 
salesRecord.branch = 'Maganjo';

salesRecord.isCreditSale = true;

//adding due date
salesRecord['dueDate'] = '10/12/2025'

console.log(salesRecord);

//logging property names 
let propertyNames = Object.keys(salesRecord)

console.log(propertyNames);

//6
for (let key in salesRecord) {
  console.log(`Property: ${key}, Value: ${salesRecord[key]}`);
}


//Part C: Loop Implementation and Data Processing

let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let totalTonnage = 0;


for (let i = 0; i < weeklyTonnage.length; i++) {

  if (typeof weeklyTonnage[i] !== "number") {
    break;
  }

  totalTonnage += weeklyTonnage[i];

}

// Calculate average daily tonnage
let averageTonnage = totalTonnage / weeklyTonnage.length;

// Log results
console.log("Total weekly tonnage:", totalTonnage);
console.log("Average daily tonnage:", averageTonnage);
//Part A: Higher Order Functions - Data Transformation

//1. creating an array of objects 
const procurementRecords = [
    {
        id: 1,
        dealerName: "Nivana Farmers Ltd",
        produceType: "Maize",
        tonnageInKgs: 120,
        costInUgx: 180000,
        procurementDate: new Date("2025-01-10")
    },
    {
        id: 2,
        dealerName: "Nivanah Harvest Co",
        produceType: "Beans",
        tonnageInKgs: 80,
        costInUgx: 160000,
        procurementDate: new Date("2025-01-15")
    },
    {
        id: 3,
        dealerName: "ohio Agro Suppliers",
        produceType: "rice",
        tonnageInKgs: 150,
        costInUgx: 375000,
        procurementDate: new Date("2025-02-02")
    },
    {
        id: 4,
        dealerName: "Nansana Produce Market",
        produceType: "millet",
        tonnageInKgs: 200,
        costInUgx: 140000,
        procurementDate: new Date("2025-02-10")
    },
    {
        id: 5,
        dealerName: "Eastern Growers Union",
        produceType: "beans",
        tonnageInKgs: 95,
        costInUgx: 142500,
        procurementDate: new Date("2025-02-18")
    },
    {
        id: 6,
        dealerName: "mubende Cooperative",
        produceType: "coffee",
        tonnageInKgs: 6000,
        costInUgx: 48000,
        procurementDate: new Date("2025-03-01")
    }
];

//2. using the .map() method
const procurementWithCostPerKg = procurementRecords.map(record => {
    return {
        ...record,
        costPerKg: record.costInUgx / record.tonnageInKgs
    };
});

//output check
console.log(procurementWithCostPerKg);


//3. filter records 
const highTonnageProcurements = procurementRecords.filter(record => {
    return record.tonnageInKgs >= 1000;
});

// Log the filtered array
console.log(highTonnageProcurements);

// Log the number of records that meet the requirement
console.log(highTonnageProcurements.length);

//4. using reduce() method

// Calculate total tonnage procured
const totalTonnage = procurementRecords.reduce((accumulator, record) => {
    return accumulator + record.tonnageInKgs;
}, 0);

// Calculate total cost in UGX
const totalCost = procurementRecords.reduce((accumulator, record) => {
    return accumulator + record.costInUgx;
}, 0);

// Log results using template literals
console.log(`Total Tonnage Procured: ${totalTonnage} Kgs`);
console.log(`Total Procurement Cost: UGX ${totalCost}`);



//Part B: Sets for Unique Data Management

//5. 
const getUniqueDealers = (records) => {
    const dealerSet = new Set();

    records.forEach( record => {
        dealerSet.add(record.dealerName);
    });

    return Array.from(dealerSet);
}

// Call the function and log the result
const uniqueDealers = getUniqueDealers(procurementRecords);
console.log(uniqueDealers);

//6.
let authorizedRoles = new Set();

authorizedRoles.add("Manager");
authorizedRoles.add("Director");

const isAuthorizedForProcurement = (userRole)=>{
    return authorizedRoles.has(userRole);
}

// Example usage
console.log(isAuthorizedForProcurement("Manager"));   
console.log(isAuthorizedForProcurement("Director"));  
console.log(isAuthorizedForProcurement("Pamella")); 



//Part C: Maps for Price Management

//7
const kglPriceList = new Map();

kglPriceList.set("Beans", 2000);
kglPriceList.set("Grain maize", 1500);
kglPriceList.set("Cow peas", 2500);
kglPriceList.set("G-nuts", 7200);
kglPriceList.set("Soybeans", 5800);

console.log(kglPriceList)

//8
const calculateSaleTotal = (produceName, tonnageInKgs )=>{
    pricePerKg = kglPriceList.get(produceName);
    if(pricePerKg){
        return pricePerKg * tonnageInKgs;
    }else{
        return `Price not found for ${produceName}`;
    }
}

// Example usage
console.log(calculateSaleTotal("Beans", 500));     
console.log(calculateSaleTotal("G-nuts", 300));    
console.log(calculateSaleTotal("Wheat", 400));


//9.
for (let [name, price] of kglPriceList) {
  console.log(`Produce: ${name}, Price per Kg: ${price} UgX`);
}

const highestPrice = Array.from(kglPriceList.values()).reduce(function (max, price) {
  return price > max ? price : max;
}, 0);

console.log(`Highest Price per Kg: ${highestPrice} UgX`);

const https = require("https");
const readline = require("readline")

// from  this webite  : https://app.exchangerate-api.com/activate-account
// this code to see the use of api key 


const api_key = "8e16e375383a4f12792edf0a";
const url = 'https://v6.exchangerate-api.com/v6/8e16e375383a4f12792edf0a/latest/USD';



rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


https.get(url, (response) => {
    let data = ""
    response.on('data', (chunk) => {
        data += chunk

    })
    response.on("end", () => {
        const rates = JSON.parse(data).conversion_rates
        console.log(rates)
           
    const ask = () => {
    rl.question("Enter the amount (USD) (or 'exit' to quit): ", (amount) => {
        if (amount.trim().toLowerCase() === "exit") {
            console.log("Goodbye!");
            rl.close();
            return;
        }

        rl.question("Convert to (INR, HUF): ", (convertTo) => {
            const currency = convertTo.trim().toUpperCase();
            const numAmount = Number(amount);

            if (Number.isNaN(numAmount)) {
                console.log("Invalid amount. Please enter a number.");
            } else if (Object.hasOwn(rates, currency)) {
                const result = numAmount * rates[currency];
                console.log(`${numAmount} USD = ${result.toFixed(2)} ${currency}`);
            } else {
                console.log("Currency not supported.");
            }

            ask(); // safely loops back without closing rl
        });
    });
};

ask();


    })
})


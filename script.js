async function convertCurrency() {

    let amount = document.getElementById("amount").value;
    let fromCurrency = document.getElementById("fromCurrency").value;
    let toCurrency = document.getElementById("toCurrency").value;

    if (amount === "" || amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    try {

        // API URL
        let url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;

        // Fetch exchange rates
        let response = await fetch(url);
        let data = await response.json();

        // Get exchange rate
        let rate = data.rates[toCurrency];

        // Calculate converted amount
        let convertedValue = (amount * rate).toFixed(2);

        // Display result
        document.getElementById("convertedAmount").innerHTML =
            `${amount} ${fromCurrency} = ${convertedValue} ${toCurrency}`;

        document.getElementById("exchangeRate").innerHTML =
            `1 ${fromCurrency} = ${rate} ${toCurrency}`;

    } catch(error) {

        document.getElementById("convertedAmount").innerHTML =
            "Error fetching exchange rates.";

        console.log(error);
    }
}
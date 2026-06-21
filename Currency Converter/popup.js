const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

convertBtn.addEventListener("click", async () => {

    const amount = document.getElementById("amount").value;
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    if(amount === ""){
        alert("Enter amount");
        return;
    }

    const URL =
    `https://api.exchangerate-api.com/v4/latest/${from}`;

    try {

        const response = await fetch(URL);
        const data = await response.json();

        const rate = data.rates[to];

        const converted = (amount * rate).toFixed(2);

        result.innerHTML =
        `${amount} ${from} = ${converted} ${to}`;

    }
    catch(error){
        result.innerHTML = "Conversion failed";
    }

});
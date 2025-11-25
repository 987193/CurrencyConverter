const fromAmountElement=document.querySelector(".amount");
const convertedAmountElement=document.querySelector(".convertedAmount");
const fromCurrencyElement=document.querySelector(".fromCurrency");
const toCurrencyElement=document.querySelector(".toCurrency");
const result=document.querySelector(".result");
const converterContainer=document.querySelector(".converter-container");

// Array to populate the select tags with these countries 
const countries = [
    { code: "USD", name: "United States Dollar" },
    { code: "INR", name: "Indian Rupee" },
    { code: "EUR", name: "Euro" },
    { code: "GBP", name: "British Pound Sterling" },
    { code: "AUD", name: "Australian Dollar" },
    { code: "CAD", name: "Canadian Dollar" },
    { code: "JPY", name: "Japanese Yen" },
    { code: "CNY", name: "Chinese Yuan" },
    { code: "AED", name: "United Arab Emirates Dirham" },
    { code: "CHF", name: "Swiss Franc" },
    { code: "RUB", name: "Russian Ruble" },
    { code: "NZD", name: "New Zealand Dollar" },
    { code: "SGD", name: "Singapore Dollar" },
    { code: "HKD", name: "Hong Kong Dollar" },
    { code: "ZAR", name: "South African Rand" },
    { code: "BRL", name: "Brazilian Real" },
    { code: "MXN", name: "Mexican Peso" },
    { code: "KRW", name: "South Korean Won" },
    { code: "SEK", name: "Swedish Krona" },
    { code: "NOK", name: "Norwegian Krone" },
    { code: "DKK", name: "Danish Krone" },
    { code: "TRY", name: "Turkish Lira" },
    { code: "PLN", name: "Polish Zloty" },
    { code: "THB", name: "Thai Baht" },
    { code: "IDR", name: "Indonesian Rupiah" },
    { code: "MYR", name: "Malaysian Ringgit" },
    { code: "PKR", name: "Pakistani Rupee" },
    { code: "BDT", name: "Bangladeshi Taka" },
    { code: "LKR", name: "Sri Lankan Rupee" },
    { code: "VND", name: "Vietnamese Dong" },
    { code: "PHP", name: "Philippine Peso" },
    { code: "ILS", name: "Israeli New Shekel" },
    { code: "EGP", name: "Egyptian Pound" },
    { code: "MAD", name: "Moroccan Dirham" },
    { code: "NGN", name: "Nigerian Naira" },
    { code: "KWD", name: "Kuwaiti Dinar" },
    { code: "QAR", name: "Qatari Riyal" },
    { code: "OMR", name: "Omani Rial" },
    { code: "BHD", name: "Bahraini Dinar" },
    { code: "JOD", name: "Jordanian Dinar" },
    { code: "KES", name: "Kenyan Shilling" },
    { code: "GHS", name: "Ghanaian Cedi" },
    { code: "TZS", name: "Tanzanian Shilling" },
    { code: "ETB", name: "Ethiopian Birr" },
    { code: "COP", name: "Colombian Peso" },
    { code: "ARS", name: "Argentine Peso" },
    { code: "CLP", name: "Chilean Peso" },
    { code: "PEN", name: "Peruvian Sol" },
    { code: "UYU", name: "Uruguayan Peso" },
    { code: "CRC", name: "Costa Rican Colón" },
    { code: "DOP", name: "Dominican Peso" },
    { code: "JMD", name: "Jamaican Dollar" },
    { code: "BND", name: "Brunei Dollar" },
    { code: "BGN", name: "Bulgarian Lev" },
    { code: "CZK", name: "Czech Koruna" },
    { code: "HUF", name: "Hungarian Forint" },
    { code: "RON", name: "Romanian Leu" }
];


countries.forEach(country=>{
    const option1=document.createElement('option');
    const option2=document.createElement('option');
    option1.setAttribute('value',country.code);
    option2.setAttribute('value',country.code);
    option1.val=option2.val=country.code;
    option1.textContent=option2.textContent=`${country.code}(${country.name})`;
    
    fromCurrencyElement.appendChild(option1);
    toCurrencyElement.appendChild(option2);

    //setting default values
    fromCurrencyElement.value="USD";
    toCurrencyElement.value="INR";

})

// function to get exchange rate 
const getExchangeRate =async()=>{
    const amount=parseFloat(fromAmountElement.value);
    const fromCurrency=fromCurrencyElement.value;
    console.log(fromCurrencyElement);
    const toCurrency=toCurrencyElement.value;
    result.textContent= `Fetching Exchange Rates.....`

    try {
    //Fetching data from API
    const response= await fetch(`https://v6.exchangerate-api.com/v6/efd8644412d10b47eff20266/latest/${fromCurrency}`);
    const data= await response.json();

    const conversionRate=data.conversion_rates[toCurrency];
    const convertedAmount= (amount*conversionRate).toFixed(2);
    if(typeof(conversionRate)==='undefined'){
        converterContainer.innerHTML=`Exchange rate data is not available for selected countries`;
        convertedAmountElement=""
    }
    else {
        convertedAmountElement.value=convertedAmount;
        result.textContent=`${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`
    }
    } catch (error) {
        converterContainer.innerHTML= `<h2>Error While Fetching exchange rates!!</h2>`;
    }

}

// Fetching exchange rate when user input the amount
fromAmountElement.addEventListener('input',getExchangeRate);
// Fetching exchange rate when user change the currency
fromCurrencyElement.addEventListener('change',getExchangeRate);
toCurrencyElement.addEventListener('change',getExchangeRate);
window.addEventListener('load',getExchangeRate);
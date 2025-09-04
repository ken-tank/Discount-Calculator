var priceElement;
var discountElement;
var percentElement;
var resultElement;

var price = 0;
var discount = 0;
var result = 0;

function Calculate() 
{
    if (isNaN(price)) price = 0;
    if (isNaN(discount)) discount = 0;
    var cut = price * (discount == 0 ? 0 : discount / 100);
    result = price - cut;
    resultElement.innerHTML = parseFloat(result.toFixed(2)).toString();
}

function init() 
{
    priceElement = document.getElementById("price");
    discountElement = document.getElementById("discount");
    percentElement = document.getElementById("percent");
    resultElement = document.getElementById("result");

    percentElement.value = 0;
    discountElement.value = discount;
    priceElement.value = price;

    priceElement.addEventListener("change", function(callback) {
        price = parseFloat(callback.target.value);
        Calculate();
    })
    discountElement.addEventListener("change", function(callback) {
        discount = parseFloat(callback.target.value);
        percentElement.value = discount;
        Calculate();
    })
    percentElement.addEventListener("input", function(callback) {
        discount = callback.target.value;
        discountElement.value = discount;
        Calculate();
    })
}

init();

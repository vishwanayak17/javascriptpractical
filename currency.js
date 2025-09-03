function USDTOINR(){
    let Usd = document.getElementById("USD").value ;
    let INR = Usd/85
    document.getElementById("INR").value = INR 
}
function INRTOUSD(){
    let INR = document.getElementById("INR").value 
    let USD = INR * 85
    document.getElementById("USD").value = USD
}
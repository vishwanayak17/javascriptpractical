function FahrenheitToCelsius(){
    let Fahrenheit = document.getElementById("Fahrenheit").value ; 
    let Celsius = (Fahrenheit - 32) * 5/9;
    document.getElementById("Celsius").value = Celsius;
}
function CelsiusToFahrenheit(){
    let Celsius = document.getElementById("Celsius").value ;
    let Fahrenheit = (Celsius*9/5) + 32 ; 
    document.getElementById("Fahrenheit").value = Fahrenheit;
}

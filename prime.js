function num(){
    let a = document.getElementById("prime").value;
    let b = true;
for (let i = 2 ; i<a ; i++){
    if (a % i == 0){
        b = false;
    }
}
if (b == true){
    document.getElementById("num1").innerHTML = "It is Prime Number";
}
else{
    document.getElementById("num1").innerHTML = "It is not Prime Number";
}
}
function odd(){
    let c = document.getElementById("prime").value;
    if(c % 2 ==0){
        document.getElementById("num2").innerHTML = "It is Even Number";
    }
    else{
        document.getElementById("num2").innerHTML = "It is Odd Number";
    }
}
function age(){
    let i = document.getElementById("prime").value;
    if(i >= 18){
        document.getElementById("num3").innerHTML = "It is Eligible for Vote";
    }
    else{
        document.getElementById("num3").innerHTML = "It is  not Eligible for Vote";
    }
}
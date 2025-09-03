const array = [];
function oddeven(){
    let x = document.getElementById("number").value ;
    array.push(x);
    document.getElementById("nbr").innerHTML = "array" + JSON.stringify(array);
let a = array.filter((n) => n % 2 == 0);
document.getElementById("ayu").innerHTML = "This is even number:-" + a;
let b = array.filter((n) => n % 2 !==0);
document.getElementById("vish").innerHTML = "This is Odd Number:-" + b;
}
const array = [];
function Num(){
    let x = document.getElementById("number").value ; 
    array.push(x)
    document.getElementById("rut").innerHTML = "Before Map method:-" + array;
    let double = array.map((x) => x * 2);
    document.getElementById("vish").innerHTML = "After Map method:-" + double;
}
const array = [];
function Num(){
    let a = document.getElementById("number").value ; 
    array.push(a)
    document.getElementById("rut").innerHTML = "array" + JSON.stringify(array);
    let accending = array.sort(function (x,y) {return x-y;} )
    document.getElementById("vish").innerHTML = "Accending" + JSON.stringify(accending);
    let decending = array.sort(function (x,y) {return y-x;})
    document.getElementById("rush").innerHTML = "Decending" + JSON.stringify(decending);
}
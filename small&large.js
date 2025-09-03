const array = [];
function find(){
    let num = document.getElementById("number").value;
    array.push(num);
    document.getElementById("rush").innerHTML = JSON.stringify(array);
let accending = array.sort(function(a,b) {return a-b;})
document.getElementById("vish").innerHTML = "Accending Number:-" + JSON.stringify(accending);

let small = accending[0];
let large = accending[accending.length - 1];
document.getElementById("vpn").innerHTML = "Small Number:-" + JSON.stringify(small);
document.getElementById("rbr").innerHTML = "Larger Number:-" + JSON.stringify(large);
}

const Number = [];
function check(){
    let nan = document.getElementById("name").value ;  
    Number.push(nan); 
    document.getElementById("rut").innerHTML = JSON.stringify(Number);
let accending = Number.sort(function (a,b) {
    return a-b ;
})
    document.getElementById("vish").innerHTML = "" + JSON.stringify(accending);
let decending = Number.sort(function(a,b)
{return b - a});
document.getElementById("rush").innerHTML = "" + JSON.stringify(decending);
}
const a = [11,17,20,23];
const b = [1,15,10,25];
function merge(){
    let x = a.concat(b)
    
    let y = x.sort(function(a,b){return a - b;})
    document.getElementById("vish").innerHTML = y;
}
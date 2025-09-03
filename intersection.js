const a = [11,17,23,1];
const b = [17,24,11,2];
function number(){
   let x = a.filter((x) => b.includes(x));
    document.getElementById("vish").innerHTML = x;
}
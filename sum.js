const array = [];
function Num(){
     let x = document.getElementById("number").value ;
     array.push(x)
     document.getElementById("vish").innerHTML = array;
     let sum = 0;
     for(let i = 0; i < array.length; i++){
        sum += parseInt(array[i])
     }
     document.getElementById("npn").innerHTML = sum;
     let Average = sum/array.length
     document.getElementById("abc").innerHTML = Average;
}